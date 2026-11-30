const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
function boot(store = new Map()) {
  class Element {
    constructor() { this.children=[]; this.listeners={}; this.dataset={}; this.value=''; this.classList={add(){},remove(){}}; }
    set innerHTML(value) { this.html=value; this.children=[]; }
    append(...items) { this.children.push(...items); }
    replaceChildren(...items) { this.children=items; }
    setAttribute(name,value) { this[name]=value; }
    addEventListener(name,fn) { this.listeners[name]=fn; }
  }
  const elements = new Map();
  const get = id => { if(!elements.has(id))elements.set(id,new Element()); return elements.get(id); };
  const context=vm.createContext({document:{getElementById:get,createElement:()=>new Element(),querySelectorAll:()=>[]},
    localStorage:{getItem:key=>store.get(key)||null,setItem:(key,value)=>store.set(key,value)},crypto:require('node:crypto'),console});
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../script.js'),'utf8'),context);
  return {get,run:code=>vm.runInContext(code,context),store};
}
test('tasks, completion and deletion persist through page reloads',()=>{
  const app=boot(); app.get('taskInput').value='Prepare interview'; app.run('addTask()');
  const id=app.run('getCurrentTasks()[0].id'); app.run(`toggleTask(${JSON.stringify(id)})`);
  const reloaded=boot(app.store); assert.equal(reloaded.run('getCurrentTasks()[0].completed'),true);
  reloaded.run(`deleteTask(${JSON.stringify(id)})`); assert.equal(boot(app.store).run('getCurrentTasks().length'),0);
});
test('HTML task content stays literal and controls still work',()=>{
  const app=boot(); const text='<img src=x onerror=alert(1)>'; app.get('taskInput').value=text; app.run('addTask()');
  const item=app.get('tasksList').children[0]; assert.equal(item.children[1].textContent,text); assert.equal(item.children[1].children.length,0);
  item.children[0].listeners.change(); assert.equal(app.run('getCurrentTasks()[0].completed'),true);
  app.get('tasksList').children[0].children[3].children[0].listeners.click(); assert.equal(app.run('getCurrentTasks().length'),0);
});
test('month navigation does not skip February from March 31',()=>{
  const app=boot(); app.run('currentDate = new Date(2026, 2, 31)'); app.get('prevMonth').listeners.click(); assert.equal(app.run('getMonthKey()'),'2026-1');
  app.get('nextMonth').listeners.click(); assert.equal(app.run('getMonthKey()'),'2026-2');
});
test('malformed saved data is ignored',()=>{
  for(const value of ['{broken','null','[]','{"2026-11":[null,{"id":1}]}']) { const app=boot(new Map([['monthly-tasks-v1',value]])); assert.equal(app.run('getCurrentTasks().length'),0); }
});
