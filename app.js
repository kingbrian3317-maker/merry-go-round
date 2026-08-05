import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getDatabase,
  ref,
  get,
  set,
  onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCdGlZqNmEgbVPTzCBLpOAIirBeUYY0Les",
  authDomain: "muindi-merry-go-round.firebaseapp.com",
  databaseURL: "https://muindi-merry-go-round-default-rtdb.firebaseio.com",
  projectId: "muindi-merry-go-round",
  storageBucket: "muindi-merry-go-round.firebasestorage.app",
  messagingSenderId: "857141018810",
  appId: "1:857141018810:web:ece69144a1a972c746c283"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const btn = document.getElementById("pickBtn");
const input = document.getElementById("memberName");
const result = document.getElementById("result");
const table = document.getElementById("membersTable");

btn.onclick = async () => {

  const name = input.value.trim();

  if(name===""){
      alert("Enter your name");
      return;
  }

  const snap = await get(ref(db,"members"));

  let members = snap.exists() ? snap.val() : {};

  if(members[name]){
      alert("You already picked Number " + members[name].number);
      return;
  }

  let used=[];

  Object.values(members).forEach(m=>{
      used.push(m.number);
  });

  let available=[];

  for(let i=1;i<=11;i++){

      if(!used.includes(i)){
          available.push(i);
      }

  }

  if(available.length===0){
      alert("All numbers have been allocated.");
      return;
  }

  const random=available[Math.floor(Math.random()*available.length)];

  await set(ref(db,"members/"+name),{
      number:random,
      time:new Date().toISOString()
  });

  result.innerHTML="<h2>"+name+
      "</h2><h1>Your Number is "+random+"</h1>";

};

onValue(ref(db,"members"),snapshot=>{

table.innerHTML="";

if(!snapshot.exists()) return;

const members=snapshot.val();

Object.keys(members).forEach(name=>{

table.innerHTML+=`
<tr>
<td>${name}</td>
<td>${members[name].number}</td>
</tr>
`;

});

});
