


// ═══════════════════════════════════════════════════════════════
// ══ STATE ═════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let S = {
  items:[
    {id:1,name:"باراسيتامول 500 مج",unit:"قرص",note:"مسكن — خافض للحرارة",stock:100},
    {id:2,name:"أموكسيسيلين 500 مج",unit:"كبسولة",note:"مضاد حيوي",stock:80},
    {id:3,name:"أوميبرازول 20 مج",unit:"كبسولة",note:"للمعدة — قبل الأكل",stock:60},
    {id:4,name:"ميتفورمين 500 مج",unit:"قرص",note:"لسكر — مع الأكل",stock:120},
    {id:5,name:"أتورفاستاتين 20 مج",unit:"قرص",note:"لكوليسترول — ليلاً",stock:90},
    {id:6,name:"أملوديبين 5 مج",unit:"قرص",note:"لضغط الدم",stock:70},
    {id:7,name:"ميتوبرولول 50 مج",unit:"قرص",note:"للقلب والضغط",stock:55},
    {id:8,name:"لوسارتان 50 مج",unit:"قرص",note:"لضغط الدم",stock:85},
    {id:9,name:"سيتريزين 10 مج",unit:"قرص",note:"مضاد للحساسية",stock:40},
    {id:10,name:"إيبوبروفين 400 مج",unit:"قرص",note:"مسكن — مضاد التهاب",stock:95},
    {id:11,name:"ميترونيدازول 500 مج",unit:"قرص",note:"مضاد حيوي",stock:50},
    {id:12,name:"كلوبيدوجريل 75 مج",unit:"قرص",note:"مضاد تخثر",stock:45},
    {id:13,name:"ليفوثيروكسين 50 مكجم",unit:"قرص",note:"لدرقية — صايم",stock:35},
    {id:14,name:"جليمبيريد 2 مج",unit:"قرص",note:"لسكر — قبل الأكل",stock:65},
    {id:15,name:"فيتامين د٣ 1000 وح",unit:"قرص",note:"مكمل غذائي",stock:110},
    {id:16,name:"أسبرين 81 مج",unit:"قرص",note:"مضاد تخثر — للوقاية",stock:130},
    {id:17,name:"رامبريل 5 مج",unit:"قرص",note:"لضغط — لحماية الكلى",stock:75},
    {id:18,name:"فوروسيميد 40 مج",unit:"قرص",note:"مدر للبول",stock:30},
  ],
  nextId:19,
  patients:[],
  currentItems:[],
  daily:{},       // date -> [{patientName,patientId,items:{name:qty}}]
  archive:{},     // date -> same (permanent)
  receipts:[],    // [{id,itemName,qty,company,deliveryNo,orderNo,date}]
  inventory:{},         // monthKey -> {items:[{name,opening,in,out,balance}],carriedFrom}
  archiveInventory:{},  // date -> inventory snapshot at archive time
  activeInvMonth:'',
  orderPlanningOverrides:{}, // itemName -> {m1,m2,m3,avg,order} تعديلات المستخدم اليدوية
  date:'',
  activeDay:'',
};

try{
  const s=JSON.parse(localStorage.getItem('pharm_v4')||'{}');
  if(s.items)S.items=s.items;
  if(s.nextId)S.nextId=s.nextId;
  if(s.patients)S.patients=s.patients;
  if(s.daily)S.daily=s.daily;
  if(s.archive)S.archive=s.archive;
  if(s.receipts)S.receipts=s.receipts;
  if(s.inventory)S.inventory=s.inventory;
  if(s.activeInvMonth)S.activeInvMonth=s.activeInvMonth;
  if(s.archiveInventory)S.archiveInventory=s.archiveInventory;
  if(s.orderPlanningOverrides)S.orderPlanningOverrides=s.orderPlanningOverrides;
}catch(e){}

// ═══════════════════════════════════════════════════════════════
// ══ CLOUD SYNC — تم إلغاء المزامنة نهائياً ══
// البرنامج بيشتغل الآن محلي بالكامل عن طريق localStorage بس، من غير أي اتصال بالإنترنت
// أو Firebase. الدوال تحت اتسابت بنفس الأسماء (بدون أي تأثير حقيقي) عشان أي جزء تاني في
// الكود بينادي عليها يفضل شغال عادي من غير أي تعديل أو كسر في باقي النظام.
// ═══════════════════════════════════════════════════════════════
let fbDb=null, fbColl=null, fbOldDocRef=null, _fbReady=false, _applyingRemote=false, _fbSaveTimer=null;
let fbAuth=null, _cloudStarted=false;
let _docStatus={};
let _lastPushedJSON={};
let _localDirtySince={};

function setSyncStatus(){ /* المزامنة ملغاة — مفيش حاجة تتعرض */ }

function doLogin(){ /* شاشة الدخول ملغاة مع إلغاء المزامنة */ }

function doLogout(){ /* شاشة الدخول ملغاة مع إلغاء المزامنة */ }

function buildSyncPayload(){
  return{
    items:S.items,nextId:S.nextId,patients:S.patients,daily:S.daily,archive:S.archive,
    receipts:S.receipts,inventory:S.inventory,activeInvMonth:S.activeInvMonth,
    archiveInventory:S.archiveInventory,orderPlanningOverrides:S.orderPlanningOverrides,
    _updatedAt:Date.now()
  };
}

function buildDocPayload(fields){
  const payload={_updatedAt:Date.now()};
  fields.forEach(function(f){payload[f]=S[f];});
  return payload;
}

function pushDocToCloud(){ /* المزامنة ملغاة */ }
function pushToCloud(){ /* المزامنة ملغاة */ }
function appendDailyRowToCloud(){ /* المزامنة ملغاة */ }
function pushDailyDayToCloud(){ /* المزامنة ملغاة */ }
function appendReceiptToCloud(){ /* المزامنة ملغاة */ }
function pushReceiptsToCloud(){ /* المزامنة ملغاة */ }
function appendItemToCloud(){ /* المزامنة ملغاة */ }
function markAllDirty(){ /* المزامنة ملغاة */ }
function applyDocData(){ /* المزامنة ملغاة */ }
function mergeAdditiveEntries(localArr){ return localArr; }
function updateAggregateStatus(){ /* المزامنة ملغاة */ }

function renderAll(){
  renderItemsGrid();renderDaily();renderArchive();renderReceipts();renderInventory();
  updateStats();updateBackupStats();renderPatientsDB();renderStockAlertBanner();
}

function startCloudSync(){ /* المزامنة ملغاة — البرنامج بيعتمد بالكامل على localStorage */ }

function save(){
  let ok=true,failReason='';
  try{
    // توحيد أرصدة الأصناف مع دفتر الجرد قبل أي حفظ لمنع اختلاف شاشة الأصناف عن الجرد.
    reconcileInventoryState();
    localStorage.setItem('pharm_v4',JSON.stringify(buildSyncPayload()));
  }catch(e){
    ok=false;
    failReason=(e&&e.name==='QuotaExceededError')?'مساحة التخزين في المتصفح ممتلئة':'خطأ غير متوقع';
    console.error('save() failed:',e);
  }
  markAllDirty();
  if(!_applyingRemote){
    clearTimeout(_fbSaveTimer);
    _fbSaveTimer=setTimeout(pushToCloud,400); // تجميع التحديثات المتقاربة في طلب واحد
  }
  const b=document.getElementById('saveBadge');
  if(ok){
    b.style.background='var(--sage3)';b.style.color='var(--sage2)';
    document.getElementById('saveText').textContent='تم الحفظ ✓';
    setTimeout(()=>{document.getElementById('saveText').textContent='محفوظ تلقائياً';},2000);
  }else{
    b.style.background='var(--crim2)';b.style.color='var(--crimson)';
    document.getElementById('saveText').textContent='⚠️ فشل الحفظ!';
    toast('فشل حفظ التعديل: '+failReason+' — التعديل ده لسه مش محفوظ، حاول تفضي مساحة أو استخدم متصفح تاني','error');
  }
  return ok;
}
function manualSave(){save();toast('تم الحفظ ✓','success');}
setInterval(save,30000);

window.onload=()=>{
  const today=new Date().toISOString().split('T')[0];
  document.getElementById('globalDate').value=today;
  S.date=today;S.activeDay=today;
  // Initialize inventory for current month if not exists
  const cm=getMonthKey(today);
  if(!S.inventory[cm]){
    S.inventory[cm]={items:[],carriedFrom:''};
    initInventoryMonth(cm);
  }
  if(!S.activeInvMonth)S.activeInvMonth=cm;
  reconcileInventoryState();
  save();
  renderItemsGrid();renderDaily();renderArchive();renderReceipts();renderInventory();updateStats();updateBackupStats();
  renderPatientsDB();renderStockAlertBanner();
};

function onDateChange(){
  S.date=document.getElementById('globalDate').value;
  S.activeDay=S.date;
  dailyPage=0;
  renderDaily();updateStats();
}

// ═══════════════════════════════════════════════════════════════
// ══ NAVIGATION ════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function showPage(n){
  if(n!=='receipts')_receiptEditingId=null; // لو خرجنا من صفحة الوارد نلغي أي تعديل شغال عشان الرسم يشتغل عادي تاني
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('page-'+n).classList.add('active');
  const navEl=document.getElementById('nav-'+n);
  if(navEl)navEl.classList.add('active');
  else if(n==='archive-view')document.getElementById('nav-archive').classList.add('active');
  if(n==='daily')renderDaily();
  if(n==='items')renderItemsGrid();
  if(n==='archive')renderArchive();
  if(n==='receipts')renderReceipts();
  if(n==='inventory')renderInventory();
  if(n==='backup')updateBackupStats();
  if(n==='patients')renderPatientsDB();
}

// ═══════════════════════════════════════════════════════════════
// ══ AUTOCOMPLETE HELPERS ══════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function closeAllLists() {
    document.querySelectorAll('.autocomplete-list').forEach(list => {
        list.classList.remove('open');
    });
}

// ═══════════════════════════════════════════════════════════════
// ══ PATIENT AUTOCOMPLETE ══════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let pIdx=-1;
function onPatientNameInput(){
  closeAllLists();
  clearPatientFieldErrors();
  const v=document.getElementById('patientName').value.trim();
  const idVal=document.getElementById('patientId').value.trim();
  const dd=document.getElementById('nameDropdown');
  if(idVal && v.length>=2){
    const patWithId=S.patients.find(p=>p.id===idVal);
    if(patWithId && patWithId.name!==v){
      showPatientMismatchError(v, idVal, patWithId.name, idVal);
      document.getElementById('patientId').style.border='2px solid var(--crimson)';
      document.getElementById('patientName').style.border='2px solid var(--crimson)';
    }
  }
  if(v.length<2){dd.classList.remove('open');return;}
  const m=S.patients.filter(p=>p.name.includes(v)||(p.id&&p.id.includes(v))).slice(0,7);
  if(!m.length){dd.classList.remove('open');return;}
  dd.innerHTML=m.map(p=>`<div class="autocomplete-item" onmousedown="event.preventDefault();selPat('${ec(p.name)}','${ec(p.id)}')"><strong>${hl(p.name,v)}</strong><span style="color:var(--text3);font-size:12px;margin-right:8px;">${p.id||''}</span></div>`).join('');
  dd.classList.add('open');pIdx=-1;
}
function onPatientIdInput(){
  const idVal=document.getElementById('patientId').value.trim();
  const nameVal=document.getElementById('patientName').value.trim();
  const dd=document.getElementById('idDropdown');

  if(!idVal){dd.classList.remove('open');return;}

  // Show autocomplete suggestions matching the typed ID
  if(idVal.length>=2){
    const m=S.patients.filter(p=>p.id&&p.id.includes(idVal)).slice(0,7);
    if(m.length){
      dd.innerHTML=m.map(p=>`<div class="autocomplete-item" onmousedown="event.preventDefault();selPat('${ec(p.name)}','${ec(p.id)}')"><strong>${p.id}</strong><span style="color:var(--text3);font-size:12px;margin-right:8px;">${p.name}</span></div>`).join('');
      dd.classList.add('open');
    } else {
      dd.classList.remove('open');
    }
  } else {
    dd.classList.remove('open');
  }

  // Check if this ID belongs to a known patient (exact match)
  const patWithId=S.patients.find(p=>p.id===idVal);

  if(patWithId){
    if(nameVal && nameVal!==patWithId.name){
      // Name entered doesn't match the registered ID
      showPatientMismatchError(nameVal, idVal, patWithId.name);
      document.getElementById('patientId').style.border='2px solid var(--crimson)';
      document.getElementById('patientName').style.border='2px solid var(--crimson)';
      return;
    }
    // ID found and name matches (or name empty) — fill name
    document.getElementById('patientName').value=patWithId.name;
    document.getElementById('nameDropdown').classList.remove('open');
    clearPatientFieldErrors();
    return;
  }

  // ID not found — check if name is registered with a different ID
  if(nameVal){
    const patWithName=S.patients.find(p=>p.name===nameVal);
    if(patWithName && patWithName.id && patWithName.id!==idVal){
      showPatientMismatchError(nameVal, idVal, patWithName.name, patWithName.id);
      document.getElementById('patientId').style.border='2px solid var(--crimson)';
      document.getElementById('patientName').style.border='2px solid var(--crimson)';
      return;
    }
  }
  clearPatientFieldErrors();
}

function showPatientMismatchError(enteredName, enteredId, registeredName, registeredId){
  let msg='';
  if(registeredId===undefined){
    // name is registered with a different ID
    msg=`⚠️ تعارض في بيانات المريض!\n\nالاسم المُدخل: "${enteredName}"\nمسجل في السيستم برقم بطاقة: "${registeredId||'بدون رقم'}"\nالرقم المُدخل: "${enteredId}"\n\nيرجى التحقق من صحة الرقم القومي.`;
  } else {
    msg=`⚠️ تعارض في بيانات المريض!\n\nالاسم المُدخل: "${enteredName}"\nالرقم المُدخل: "${enteredId}"\n\nهذا الرقم مسجل باسم: "${registeredName}"\n\nيرجى التحقق من الاسم أو الرقم القومي.`;
  }
  toast('⚠️ تعارض: الاسم لا يتطابق مع الرقم القومي — تحقق من البيانات','error');
  // Show a more detailed inline error
  let errEl=document.getElementById('patientMismatchError');
  if(!errEl){
    errEl=document.createElement('div');
    errEl.id='patientMismatchError';
    errEl.style.cssText='background:#FDEEEE;border:2px solid var(--crimson);border-radius:8px;padding:12px 16px;margin-top:10px;color:var(--crimson);font-size:13px;font-weight:600;line-height:1.7;';
    const cardBody=document.getElementById('patientName').closest('.card-body');
    cardBody.appendChild(errEl);
  }
  const registeredIdDisplay = (registeredId!==undefined) ? registeredId : 'غير محدد';
  errEl.innerHTML=`🚫 <strong>تعارض في بيانات المريض</strong><br>
    الاسم المُدخل: <strong>"${enteredName}"</strong> &nbsp;|&nbsp; الرقم المُدخل: <strong>"${enteredId}"</strong><br>
    ${registeredId!==undefined
      ? `هذا الرقم القومي مسجل باسم: <strong style="color:#8B0000">"${registeredName}"</strong>`
      : `هذا الاسم مسجل برقم قومي مختلف: <strong style="color:#8B0000">"${registeredIdDisplay}"</strong>`
    }<br>
    <span style="font-size:12px;color:#666;">يرجى التحقق من صحة الاسم والرقم القومي قبل الترحيل</span>`;
  errEl.style.display='block';
}

function clearPatientFieldErrors(){
  document.getElementById('patientId').style.border='';
  document.getElementById('patientName').style.border='';
  const errEl=document.getElementById('patientMismatchError');
  if(errEl)errEl.style.display='none';
}
function handleIdEnter(e){if(e.key==='Enter'){onPatientIdInput();tryAutofillDecision();focusAfterPatient();}}
function onPatientKeydown(e){
  const dd=document.getElementById('nameDropdown');const items=dd.querySelectorAll('.autocomplete-item');if(!items.length)return;
  if(e.key==='ArrowDown'){pIdx=Math.min(pIdx+1,items.length-1);hlAc(items,pIdx);e.preventDefault();}
  if(e.key==='ArrowUp'){pIdx=Math.max(pIdx-1,0);hlAc(items,pIdx);e.preventDefault();}
  if(e.key==='Enter'&&pIdx>=0){items[pIdx].click();e.preventDefault();}
  if(e.key==='Escape')dd.classList.remove('open');
}
function selPat(name,id){
  document.getElementById('patientName').value=dc(name);
  document.getElementById('patientId').value=dc(id);
  document.getElementById('nameDropdown').classList.remove('open');
  clearPatientFieldErrors();
  tryAutofillDecision(true); // اختيار المريض من القائمة = نعبّي قراره الأخير حتى لو فيه قيم قديمة
  updateDecisionAlert();
  focusAfterPatient();
}

// ═══════════════════════════════════════════════════════════════
// ══ ITEM AUTOCOMPLETE (entry) ═════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let iIdx=-1,selItem='';
function onItemSearch(){
  closeAllLists();
  const v=document.getElementById('itemSearch').value.trim();const dd=document.getElementById('itemDropdown');selItem='';
  if(v.length<2){dd.classList.remove('open');return;}
  const m=S.items.filter(i=>i.name.includes(v)&&(i.stock||0)>0).slice(0,8);
  if(!m.length){dd.classList.remove('open');return;}
  dd.innerHTML=m.map(it=>`<div class="autocomplete-item" onmousedown="event.preventDefault();selItm('${ec(it.name)}')">${hl(it.name,v)}<span style="color:var(--text3);font-size:11px;margin-right:6px;">${it.unit}</span></div>`).join('');
  dd.classList.add('open');iIdx=-1;
}
function onItemKeydown(e){
  const dd=document.getElementById('itemDropdown');const items=dd.querySelectorAll('.autocomplete-item');
  if(e.key==='ArrowDown'){iIdx=Math.min(iIdx+1,items.length-1);hlAc(items,iIdx);e.preventDefault();return;}
  if(e.key==='ArrowUp'){iIdx=Math.max(iIdx-1,0);hlAc(items,iIdx);e.preventDefault();return;}
  if(e.key==='Enter'){if(iIdx>=0&&items[iIdx])items[iIdx].click();else if(items.length===1)items[0].click();else if(selItem)document.getElementById('itemQty').focus();e.preventDefault();return;}
  if(e.key==='Escape')dd.classList.remove('open');
}
// خريطة آخر كمية لكل صنف (للتنبؤ التلقائي) — محفوظة في localStorage
const lastQtyMap=(()=>{try{return JSON.parse(localStorage.getItem('pharma_lastQtyMap')||'{}');}catch{return {};}})();
function saveLastQtyMap(){try{localStorage.setItem('pharma_lastQtyMap',JSON.stringify(lastQtyMap));}catch(e){}}

function selItm(name){
  const d=dc(name);
  document.getElementById('itemSearch').value=d;
  selItem=d;
  document.getElementById('itemDropdown').classList.remove('open');
  const qtyInp=document.getElementById('itemQty');
  // لو فيه كمية متوقعة لهذا الصنف، ضعها تلقائياً
  if(lastQtyMap[d]){
    qtyInp.value=lastQtyMap[d];
    qtyInp.select();
    showQtyPrediction(d,lastQtyMap[d]);
  } else {
    qtyInp.value='';
  }
  qtyInp.focus();
}

function showQtyPrediction(itemName,qty){
  let hint=document.getElementById('qtyPredictHint');
  if(!hint){
    hint=document.createElement('div');
    hint.id='qtyPredictHint';
    hint.style.cssText='font-size:11px;margin-top:4px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;';
    document.getElementById('itemQty').parentNode.appendChild(hint);
  }
  clearTimeout(hint._t);
  const safeN=itemName.replace(/'/g,"\\'");
  hint.innerHTML='<span style="background:var(--teal);color:#fff;border-radius:10px;padding:2px 10px;font-size:12px;font-weight:700;">⚡ متوقع '+qty+'</span><span style="color:var(--text3);">آخر كمية مُستخدمة — عدّل لو احتجت</span><button onclick="clearPrediction(this)" data-item="'+safeN+'" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:11px;padding:0 4px;" title="مسح التنبؤ">✕ مسح</button>';
  hint.style.display='flex';
  hint._t=setTimeout(()=>{hint.style.display='none';},8000);
}


function clearPrediction(btn){
  const itemName=btn?btn.getAttribute('data-item'):'';
  if(itemName)delete lastQtyMap[itemName];
  saveLastQtyMap();
  const hint=document.getElementById('qtyPredictHint');
  if(hint)hint.style.display='none';
  document.getElementById('itemQty').value='';
  if(itemName)toast('تم مسح التنبؤ لـ "'+itemName+'"','info');
}

// ═══════════════════════════════════════════════════════════════
// ══ EDIT MODAL AUTOCOMPLETE ═══════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let eIdx=-1,selEditItem='';
function onEditItemSearch(){
  closeAllLists();
  const v=document.getElementById('editNewItem').value.trim();const dd=document.getElementById('editItemDropdown');selEditItem='';
  if(v.length<2){dd.classList.remove('open');return;}
  const m=S.items.filter(i=>i.name.includes(v)&&(i.stock||0)>0).slice(0,8);
  if(!m.length){dd.classList.remove('open');return;}
  dd.innerHTML=m.map(it=>`<div class="autocomplete-item" onclick="selEditItm('${ec(it.name)}')">${hl(it.name,v)}</div>`).join('');
  dd.classList.add('open');eIdx=-1;
}
function onEditItemKeydown(e){
  const dd=document.getElementById('editItemDropdown');const items=dd.querySelectorAll('.autocomplete-item');
  if(e.key==='ArrowDown'){eIdx=Math.min(eIdx+1,items.length-1);hlAc(items,eIdx);e.preventDefault();return;}
  if(e.key==='ArrowUp'){eIdx=Math.max(eIdx-1,0);hlAc(items,eIdx);e.preventDefault();return;}
  if(e.key==='Enter'){if(eIdx>=0&&items[eIdx])items[eIdx].click();else if(items.length===1)items[0].click();e.preventDefault();}
  if(e.key==='Escape')dd.classList.remove('open');
}
function selEditItm(name){const d=dc(name);document.getElementById('editNewItem').value=d;selEditItem=d;document.getElementById('editItemDropdown').classList.remove('open');document.getElementById('editNewQty').focus();}

document.addEventListener('click',e=>{if(!e.target.closest('.autocomplete-wrap')) closeAllLists();});

// ═══════════════════════════════════════════════════════════════
// ══ RECEIPT ITEM AUTOCOMPLETE ═════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let rIdx=-1,selRcptItem='';
function onReceiptItemSearch(){
  closeAllLists();
  const v=document.getElementById('rcptItemSearch').value.trim();const dd=document.getElementById('rcptItemDropdown');selRcptItem='';
  if(v.length<2){dd.classList.remove('open');return;}
  const m=S.items.filter(i=>i.name.includes(v)).slice(0,8);
  if(!m.length){dd.classList.remove('open');return;}
  dd.innerHTML=m.map(it=>`<div class="autocomplete-item" onmousedown="event.preventDefault();selRcptItm('${ec(it.name)}')">${hl(it.name,v)}<span style="color:var(--text3);font-size:11px;margin-right:6px;">${it.unit}</span></div>`).join('');
  dd.classList.add('open');rIdx=-1;
}
function onReceiptItemKeydown(e){
  const dd=document.getElementById('rcptItemDropdown');const items=dd.querySelectorAll('.autocomplete-item');
  if(e.key==='ArrowDown'){rIdx=Math.min(rIdx+1,items.length-1);hlAc(items,rIdx);e.preventDefault();return;}
  if(e.key==='ArrowUp'){rIdx=Math.max(rIdx-1,0);hlAc(items,rIdx);e.preventDefault();return;}
  if(e.key==='Enter'){if(rIdx>=0&&items[rIdx])items[rIdx].click();else if(items.length===1)items[0].click();e.preventDefault();}
  if(e.key==='Escape')dd.classList.remove('open');
}
function selRcptItm(name){const d=dc(name);document.getElementById('rcptItemSearch').value=d;selRcptItem=d;document.getElementById('rcptItemDropdown').classList.remove('open');document.getElementById('rcptQty').focus();}

// ═══════════════════════════════════════════════════════════════
// ══ ADD ITEM (entry page) ═════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function addItem(){
  const name=(selItem||document.getElementById('itemSearch').value).trim();
  const qty=parseFloat(document.getElementById('itemQty').value);
  if(!name){toast('أدخل اسم الصنف','error');document.getElementById('itemSearch').focus();return;}
  const matchedItem=S.items.find(i=>i.name===name);
  if(!matchedItem){toast('هذا الصنف غير موجود — اختر من قائمة الأصناف فقط','error');document.getElementById('itemSearch').focus();return;}
  if((matchedItem.stock||0)<=0){toast('نفد رصيد هذا الصنف — غير متاح للصرف','error');document.getElementById('itemSearch').value='';selItem='';document.getElementById('itemSearch').focus();return;}
  if(!qty||qty<=0){toast('أدخل كمية صحيحة','error');document.getElementById('itemQty').focus();return;}
  // احفظ الكمية للتنبؤ في المريض الجديد
  lastQtyMap[name]=qty;saveLastQtyMap();
  const ex=S.currentItems.findIndex(i=>i.itemName===name);
  if(ex>=0){S.currentItems[ex].qty+=qty;toast(`تم تحديث كمية "${name}"`,'success');}
  else{S.currentItems.push({itemName:name,qty});toast(`تمت إضافة "${name}"`,'success');}
  // أخفي الـ hint
  const hint=document.getElementById('qtyPredictHint');
  if(hint)hint.style.display='none';
  document.getElementById('itemSearch').value='';document.getElementById('itemQty').value='';selItem='';
  renderCurrentItems();document.getElementById('itemSearch').focus();
}

function renderCurrentItems(){
  const tb=document.getElementById('currentItemsBody');
  if(!S.currentItems.length){tb.innerHTML=`<tr><td colspan="4"><div class="empty-state"><div class="empty-state-icon">💊</div><div style="font-size:14px;">لم يتم إضافة أصناف بعد</div></div></td></tr>`;return;}
  tb.innerHTML=S.currentItems.map((it,i)=>`<tr><td>${i+1}</td><td>${it.itemName}</td><td class="qty">${it.qty}</td><td class="act"><button class="btn btn-sm btn-warn" onclick="editCurrItem(${i})" title="تعديل الكمية">✏</button><button class="btn btn-sm btn-danger" onclick="removeCurrItem(${i})" title="حذف">✕</button></td></tr>`).join('');
}

function editCurrItem(i){
  const q=prompt(`الكمية الجديدة لـ "${S.currentItems[i].itemName}":`,S.currentItems[i].qty);
  if(q===null)return;const nq=parseFloat(q);
  if(!nq||nq<=0){toast('كمية غير صحيحة','error');return;}
  S.currentItems[i].qty=nq;renderCurrentItems();toast('تم تعديل الكمية','success');
}
function removeCurrItem(i){S.currentItems.splice(i,1);renderCurrentItems();}
function clearCurrentItems(){if(S.currentItems.length&&!confirm('مسح جميع الأصناف؟'))return;S.currentItems=[];renderCurrentItems();}
function clearPatientEntry(){
  const name=document.getElementById('patientName').value.trim();
  const id=document.getElementById('patientId').value.trim();
  const found=S.patients.find(p=>(id&&p.id===id)||(name&&p.name===name));
  if(!found){toast('المريض غير موجود في السيستم','error');return;}
  if(!confirm(`حذف "${found.name}" من السيستم نهائياً؟`))return;
  S.patients=S.patients.filter(p=>p!==found);
  save();
  document.getElementById('patientName').value='';
  document.getElementById('patientId').value='';
  document.getElementById('decisionNo').value='';
  document.getElementById('decisionDate').value='';
  resetDecisionAuto();
  updateDecisionAlert();
  document.getElementById('itemSearch').value='';
  document.getElementById('itemQty').value='';
  selItem='';S.currentItems=[];renderCurrentItems();
  document.getElementById('nameDropdown').classList.remove('open');
  document.getElementById('patientName').focus();
  toast(`تم حذف "${found.name}" من السيستم نهائياً`,'success');
}

// ═══════════════════════════════════════════════════════════════
// ══ TRANSFER TO DAILY ═════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function validateStockAvailability(itemsObj, adjustments={}){
  const errors=[];
  Object.entries(itemsObj||{}).forEach(([name,qty])=>{
    const item=S.items.find(x=>x.name===name);
    if(!item){errors.push(`الصنف "${name}" غير موجود في قائمة الأصناف`);return;}
    const available=(Number(item.stock)||0)+(Number(adjustments[name])||0);
    if(!Number.isFinite(Number(qty))||Number(qty)<=0)errors.push(`كمية غير صحيحة للصنف "${name}"`);
    else if(Number(qty)>available)errors.push(`رصيد "${name}" غير كافٍ: المتاح ${available} والمطلوب ${qty}`);
  });
  if(errors.length){toast(errors.join(' — '),'error',9000);return false;}
  return true;
}
function applyArchiveConsumptionDelta(day, oldItems={}, newItems={}){
  const names=new Set([...Object.keys(oldItems||{}),...Object.keys(newItems||{})]);
  names.forEach(name=>{
    const delta=(Number(newItems[name])||0)-(Number(oldItems[name])||0);
    if(!delta)return;
    const item=S.items.find(x=>x.name===name);
    if(item){
      const next=(Number(item.stock)||0)-delta;
      if(next<0)throw new Error(`رصيد "${name}" غير كافٍ لتعديل الأرشيف`);
      item.stock=next;
    }
  });
  updateInventoryOut(day, Object.fromEntries([...names].map(n=>[n,(Number(newItems[n])||0)-(Number(oldItems[n])||0)]).filter(([,q])=>q>0)));
  updateInventoryOutRevert(day, Object.fromEntries([...names].map(n=>[n,(Number(oldItems[n])||0)-(Number(newItems[n])||0)]).filter(([,q])=>q>0)));
}

function transferToDaily(){
  const name=document.getElementById('patientName').value.trim();
  const id=document.getElementById('patientId').value.trim();
  const date=S.date;
  if(!name){toast('أدخل اسم المريض','error');document.getElementById('patientName').focus();return;}
  if(!date){toast('حدد التاريخ من الشريط العلوي','error');return;}
  if(!S.currentItems.length){toast('أضف صنفاً واحداً على الأقل','error');return;}
  tryAutofillDecision(); // مهم لو الاسم اتدخل صوتي أو من غير ما يحصل event
  // ── بيانات القرار (اختيارية) ──
  const decNo=document.getElementById('decisionNo').value.trim();
  const decDate=normDecisionDate(document.getElementById('decisionDate').value);
  if(decDate===null){toast('تاريخ القرار لازم يكون بصيغة mm/yy — مثال: 03/26','error');document.getElementById('decisionDate').focus();return;}
  // التنبيهات دي مش بتوقف الصرف — بس بتنبّه (بتتحسب قبل تسجيل الصرف الحالي)
  const decWarnings=evaluateDecision(name,id,decNo,decDate,date);

  // ── Conflict validation ──
  if(id){
    const patWithId=S.patients.find(p=>p.id===id);
    if(patWithId && patWithId.name!==name){
      showPatientMismatchError(name, id, patWithId.name, id);
      document.getElementById('patientId').style.border='2px solid var(--crimson)';
      document.getElementById('patientName').style.border='2px solid var(--crimson)';
      toast('❌ لا يمكن الترحيل — يوجد تعارض في بيانات المريض','error');
      return;
    }
  }
  if(name){
    const patWithName=S.patients.find(p=>p.name===name);
    if(patWithName && patWithName.id && id && patWithName.id!==id){
      showPatientMismatchError(name, id, patWithName.name, patWithName.id);
      document.getElementById('patientId').style.border='2px solid var(--crimson)';
      document.getElementById('patientName').style.border='2px solid var(--crimson)';
      toast('❌ لا يمكن الترحيل — يوجد تعارض في بيانات المريض','error');
      return;
    }
  }
  clearPatientFieldErrors();

  const obj={};S.currentItems.forEach(i=>{obj[i.itemName]=(obj[i.itemName]||0)+i.qty;});
  if(!validateStockAvailability(obj))return;
  if(id){const ex=S.patients.findIndex(p=>p.id===id);if(ex>=0)S.patients[ex].name=name;else S.patients.push({name,id});}
  else{const ex=S.patients.findIndex(p=>p.name===name);if(ex<0)S.patients.push({name,id:''});}
  // القرار المستخدم في الصرف بيتسجل في بيانات المريض (من غير ما يلغي قراراته القديمة)
  if(decNo){const prec=S.patients.find(p=>id?p.id===id:p.name===name);if(prec)registerPatientDecision(prec,decNo,decDate,true);}
  if(!S.daily[date])S.daily[date]=[];
  const batchAllocations={};
  const unmatchedItems=[];
  // Deduct from stock
  Object.entries(obj).forEach(([itemName,qty])=>{
    const it=S.items.find(i=>i.name===itemName);
    if(it){
      it.stock=Math.max(0,(it.stock||0)-qty);
      batchAllocations[itemName]=deductBatchesFIFO(it,qty); // خصم نفس الكمية من التشغيلات (الأقرب صلاحية الأول) + تسجيل التفاصيل عشان نقدر نرجعها لو المريض اتحذف بعدين
    }else{
      unmatchedItems.push(itemName); // الصنف ده مش موجود في قائمة الأصناف — الصرف اتسجل بس رصيده مش هيتنقص!
    }
  });
  const itemCodes={};Object.keys(obj).forEach(itemName=>{const found=S.items.find(i=>i.name===itemName);if(found&&found.code)itemCodes[itemName]=String(found.code);});
  const newDailyRow={patientName:name,patientId:id,items:obj,batchAllocations:batchAllocations,itemCodes:itemCodes};
  if(decNo)newDailyRow.decisionNo=decNo;
  if(decDate)newDailyRow.decisionDate=decDate;
  S.daily[date].push(newDailyRow);

  // Update inventory
  updateInventoryOut(date, obj);

  save();
  appendDailyRowToCloud(date,newDailyRow);
  document.getElementById('patientName').value='';
  document.getElementById('patientId').value='';
  document.getElementById('decisionNo').value='';
  document.getElementById('decisionDate').value='';
  resetDecisionAuto();
  updateDecisionAlert();
  document.getElementById('itemSearch').value='';
  document.getElementById('itemQty').value='';
  selItem='';
  S.currentItems=[];renderCurrentItems();updateStats();
  document.getElementById('patientName').focus();
  toast(`✓ تم ترحيل "${name}" إلى يومية ${date}`,'success');
  if(decWarnings.length){
    playAlertSound('yellow');
    decWarnings.forEach((w,i)=>setTimeout(()=>toast('⚠️ '+w,'error',8000),400+i*300));
  }
  if(unmatchedItems.length){
    toast('⚠️ تنبيه: الصنف "'+unmatchedItems.join('، ')+'" مش موجود في قائمة الأصناف الحالية — الصرف اتسجل في اليومية بس رصيد الصنف مش هيتنقص! راجع اسم الصنف من صفحة الأصناف.','error');
  }
  // Check stock after transfer
  const affectedItems=Object.keys(obj).map(n=>S.items.find(i=>i.name===n)).filter(Boolean);
  checkAndAlertStock(affectedItems);
}

// ═══════════════════════════════════════════════════════════════
// ══ القرار (رقم القرار / تاريخ القرار mm/yy) ═══════════════════
// ═══════════════════════════════════════════════════════════════
// القرار صالح 6 شهور من شهر تاريخه. التنبيهات هنا مجرد تنبيه — مش بتوقف الصرف أبداً.
const DECISION_VALID_MONTHS=6;
function escHtml(v){return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
// بتحوّل أي إدخال لصيغة mm/yy. '' = فاضي، null = صيغة غلط
function normDecisionDate(v){
  v=convertArabicDigits(String(v==null?'':v)).trim();
  if(!v)return '';
  let m=v.match(/^(\d{1,2})\s*[\/\-.\\]\s*(\d{2}|\d{4})$/);
  if(!m){const d=v.match(/^(\d{2})(\d{2})$/);if(d)m=[v,d[1],d[2]];else return null;}
  const mm=parseInt(m[1],10);
  if(mm<1||mm>12)return null;
  return String(mm).padStart(2,'0')+'/'+(m[2].length===4?m[2].slice(2):m[2]);
}
function decisionMonthIdx(dd){const m=/^(\d{2})\/(\d{2})$/.exec(dd||'');return m?(2000+parseInt(m[2],10))*12+parseInt(m[1],10)-1:null;}
function decisionIdxLabel(idx){const y=Math.floor(idx/12),mo=(idx%12)+1;return String(mo).padStart(2,'0')+'/'+String(y).slice(2);}
function normDecisionNo(v){return convertArabicDigits(String(v==null?'':v)).replace(/\s+/g,'').toLowerCase();}
function onDecisionDateInput(el){
  const d=convertArabicDigits(el.value).replace(/\D/g,'').slice(0,4);
  el.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d;
}
function onDecisionDateBlur(el){const n=normDecisionDate(el.value);if(n)el.value=n;updateDecisionAlert();}

// بترجع الشهور (yyyy-mm) اللي المريض صرف فيها على نفس رقم القرار — من اليومية الحالية + الأرشيف (الأرشيف أولى لنفس اليوم زي باقي النظام)
function decisionDispensedMonths(name,id,decNo){
  const set=new Set();const key=normDecisionNo(decNo);
  if(!key)return set;
  const days=new Set([...Object.keys(S.daily),...Object.keys(S.archive)]);
  days.forEach(d=>{
    (S.archive[d]||S.daily[d]||[]).forEach(r=>{
      const same=(id&&r.patientId===id)||r.patientName===name;
      if(same&&normDecisionNo(r.decisionNo)===key)set.add(getMonthKey(d));
    });
  });
  return set;
}
// بترجع مصفوفة رسائل تنبيه (فاضية لو مفيش حاجة). dispDate = تاريخ الصرف yyyy-mm-dd
function evaluateDecision(name,id,decNo,decDate,dispDate){
  const msgs=[];
  if(!name||!dispDate)return msgs;
  const label=decNo?('رقم '+decNo):'';
  if(decNo){
    const months=decisionDispensedMonths(name,id,decNo);
    months.delete(getMonthKey(dispDate)); // الشهر الحالي مش بيتحسب (الصرف الجديد هيبقى هو الشهر اللي بعده)
    if(months.size>=DECISION_VALID_MONTHS){
      msgs.push('المريض صرف '+months.size+' شهور على القرار '+label+' — خلصت مدة الـ '+DECISION_VALID_MONTHS+' شهور.');
    }
  }
  const di=decisionMonthIdx(decDate);
  const m=/^(\d{4})-(\d{2})/.exec(dispDate);
  if(di!==null&&m){
    const cur=parseInt(m[1],10)*12+parseInt(m[2],10)-1;
    if(cur-di>=DECISION_VALID_MONTHS){
      msgs.push('القرار '+label+' بتاريخ '+decDate+' عدّى '+DECISION_VALID_MONTHS+' شهور (كان صالح لحد '+decisionIdxLabel(di+DECISION_VALID_MONTHS-1)+').');
    }
  }
  return msgs;
}
function updateDecisionAlert(){
  const box=document.getElementById('decisionAlert');if(!box)return;
  const name=document.getElementById('patientName').value.trim();
  const id=document.getElementById('patientId').value.trim();
  const decNo=document.getElementById('decisionNo').value.trim();
  const decDate=normDecisionDate(document.getElementById('decisionDate').value);
  const msgs=(decNo||decDate)?evaluateDecision(name,id,decNo,decDate||'',S.date):[];
  if(!msgs.length){box.style.display='none';box.innerHTML='';return;}
  box.style.display='block';
  box.innerHTML=msgs.map(m=>'<div class="alert-banner yellow" style="margin-bottom:6px;">⚠️ '+escHtml(m)+' <span style="font-weight:400;font-size:12px;">(تنبيه فقط — تقدر ترحّل عادي)</span></div>').join('');
}

// ── تنبؤ رقم القرار + تعبئة تلقائية لرقم/تاريخ القرار حسب المريض ──
// بنجمع كل القرارات المسجلة قبل كده (اليومية + الأرشيف) من غير تخزين إضافي، فأي قرار اتحفظ مرة بيظهر بعد كده لوحده.
function collectKnownDecisions(){
  const src={...S.daily,...S.archive};
  const map={}; // normNo -> {no,date,day,patients:[{name,id}]}
  Object.keys(src).sort().forEach(function(day){
    (src[day]||[]).forEach(function(r){
      const no=(r.decisionNo||'').trim();if(!no)return;
      const k=normDecisionNo(no);
      if(!map[k])map[k]={no:no,date:'',day:day,patients:[]};
      const e=map[k];
      e.no=no;e.day=day; // الأحدث يكسب
      if(r.decisionDate)e.date=r.decisionDate;
      e.patients.push({name:r.patientName,id:r.patientId||''});
    });
  });
  return map;
}
function isSamePatient(a,name,id){return (id&&a.id===id)||(name&&a.name===name);}
// ترتيب القرارات: باليوم ثم بترتيب التسجيل. قرارات سجل المريض (من الشيت أو التعديل) ليها يوم (آخر تحديث للسجل) وبتترتب جواه بترتيب القايمة
// (الأحدث في الآخر) وقبل أي صرف في نفس اليوم — فأي صرف أحدث منها بيكسب، وأي صرف أقدم منها بيخسر قدامها.
function _decRank(x){return (x.day||'')+'|'+String((x.seq||0)+1000000).padStart(9,'0');}
function cmpDecNewest(a,b){const ra=_decRank(a),rb=_decRank(b);return ra<rb?1:(ra>rb?-1:0);}
function _recordDecisionCands(p){
  const list=_decisionsOf(p);
  const day=list.reduce((m,d)=>(d.at&&d.at>m?d.at:m),'');
  return list.map((d,i)=>({no:d.no,date:d.date||'',day:day,seq:-1000000+i}));
}
// القرارات الخاصة بمريض معين — الأحدث الأول
function getPatientDecisions(name,id){
  const src={...S.daily,...S.archive};
  const cands=[];let seq=0;
  Object.keys(src).sort().forEach(function(day){
    (src[day]||[]).forEach(function(r){
      seq++;
      const no=(r.decisionNo||'').trim();if(!no)return;
      if(!isSamePatient({name:r.patientName,id:r.patientId||''},name,id))return;
      cands.push({no:no,date:r.decisionDate||'',day:day,seq:seq});
    });
  });
  S.patients.forEach(function(p){
    if(!isSamePatient(p,name,id))return;
    _recordDecisionCands(p).forEach(c=>cands.push(c));
  });
  const map={};
  cands.sort((a,b)=>-cmpDecNewest(a,b)).forEach(c=>{map[normDecisionNo(c.no)]=c;});
  return Object.values(map).sort(cmpDecNewest);
}
// المريض المحدد حالياً في الحقول (لو الاسم/الرقم القومي مطابق تماماً لمريض مسجل)
function resolveCurrentPatient(){
  const name=document.getElementById('patientName').value.trim();
  const id=document.getElementById('patientId').value.trim();
  const byId=id?S.patients.find(p=>p.id===id):null;
  if(byId&&(!name||byId.name===name))return {name:byId.name,id:byId.id||''};
  if(!id&&name){const byName=S.patients.find(p=>p.name===name);if(byName)return {name:byName.name,id:byName.id||''};}
  return null;
}
let _decKey='',_decAuto={no:'',date:''};
function resetDecisionAuto(){_decKey='';_decAuto={no:'',date:''};}
// لما المريض يتغير: املا آخر قرار له تلقائي (من غير ما نمسح أي حاجة اتكتبت يدوي)
function tryAutofillDecision(force){
  const noEl=document.getElementById('decisionNo'),dtEl=document.getElementById('decisionDate');
  if(!noEl||!dtEl)return;
  const pat=resolveCurrentPatient();
  const key=pat?(pat.id?('id:'+pat.id):('name:'+pat.name)):'';
  if(key===_decKey&&!force)return;
  const untouched=force||(!noEl.value.trim()&&!dtEl.value.trim())||(noEl.value===_decAuto.no&&dtEl.value===_decAuto.date);
  _decKey=key;
  if(!untouched)return;
  const last=pat?getPatientDecisions(pat.name,pat.id)[0]:null;
  _decAuto={no:last?last.no:'',date:last?last.date:''};
  noEl.value=_decAuto.no;dtEl.value=_decAuto.date;
  updateDecisionAlert();
}
// بعد اختيار المريض: روح لأول حقل قرار فاضي، ولو الاتنين متعبيين كمّل على الصنف
function focusAfterPatient(){
  const noEl=document.getElementById('decisionNo'),dtEl=document.getElementById('decisionDate');
  if(!noEl.value.trim())noEl.focus();
  else if(!dtEl.value.trim())dtEl.focus();
  else document.getElementById('itemSearch').focus();
}
let dcIdx=-1;
// كل (رقم قرار + مريض) كعنصر مستقل — آخر صرف يكسب (بيحدد تاريخ القرار واسم المريض)
function collectDecisionPairs(){
  const src={...S.daily,...S.archive};
  const cands=[];let seq=0;
  Object.keys(src).sort().forEach(function(day){
    (src[day]||[]).forEach(function(r){
      seq++;
      const no=(r.decisionNo||'').trim();if(!no)return;
      cands.push({no:no,date:r.decisionDate||'',name:r.patientName||'',id:r.patientId||'',day:day,seq:seq});
    });
  });
  S.patients.forEach(function(p){
    _recordDecisionCands(p).forEach(c=>cands.push({...c,name:p.name||'',id:p.id||''}));
  });
  const map={};
  cands.sort((a,b)=>-cmpDecNewest(a,b)).forEach(function(c){
    const pk=c.id?('id:'+c.id):('name:'+c.name);
    const k=normDecisionNo(c.no);
    map[k+'|'+pk]={k:k,no:c.no,date:c.date,name:c.name,id:c.id,day:c.day,seq:c.seq};
  });
  return Object.values(map);
}
function onDecisionNoInput(){
  const dd=document.getElementById('decisionDropdown');
  const q=normDecisionNo(document.getElementById('decisionNo').value);
  const pat=resolveCurrentPatient()||{name:document.getElementById('patientName').value.trim(),id:document.getElementById('patientId').value.trim()};
  const hasPat=!!(pat.name||pat.id);
  const isOwn=x=>hasPat&&isSamePatient({name:x.name,id:x.id},pat.name,pat.id);
  let list=collectDecisionPairs().filter(x=>!q||x.k.includes(q));
  list.sort((a,b)=>{
    const oa=isOwn(a)?0:1,ob=isOwn(b)?0:1;
    if(oa!==ob)return oa-ob;
    return cmpDecNewest(a,b);
  });
  list=list.slice(0,7);
  if(list.length===1&&q&&list[0].k===q&&isOwn(list[0])){dd.classList.remove('open');dcIdx=-1;return;} // مطابق تماماً لقرار المريض الحالي
  if(!list.length){dd.classList.remove('open');dcIdx=-1;return;}
  dd.innerHTML=list.map(x=>'<div class="autocomplete-item" onmousedown="event.preventDefault();selDecision(\''+ec(x.no)+'\',\''+ec(x.name)+'\',\''+ec(x.id)+'\')"><strong>'+escHtml(x.no)+'</strong><span style="color:var(--text3);font-size:12px;margin-right:8px;">'+(x.date?escHtml(x.date)+' — ':'')+escHtml(x.name)+(isOwn(x)?' ⭐':'')+'</span></div>').join('');
  dd.classList.add('open');dcIdx=-1;
}
// بتعبّي المريض (اسم + رقم قومي) وتاريخ القرار من قرار معروف، وتفضّل لحقل الصنف
function applyDecisionPair(x,overwritePatient){
  const nameEl=document.getElementById('patientName'),idEl=document.getElementById('patientId');
  const dtEl=document.getElementById('decisionDate');
  const patEmpty=!nameEl.value.trim()&&!idEl.value.trim();
  if(x.name&&(overwritePatient||patEmpty)){
    let id=x.id;
    if(!id){const reg=S.patients.find(p=>p.name===x.name);if(reg&&reg.id)id=reg.id;}
    nameEl.value=x.name;idEl.value=id||'';
    document.getElementById('nameDropdown').classList.remove('open');
    document.getElementById('idDropdown').classList.remove('open');
    clearPatientFieldErrors();
    _decKey=id?('id:'+id):('name:'+x.name); // منع تعبئة القرار الأخير للمريض فوق اللي اخترناه
  }
  if(x.date&&(overwritePatient||!dtEl.value.trim()))dtEl.value=x.date;
  _decAuto={no:'',date:''};
  updateDecisionAlert();
}
function focusAfterDecision(){
  const dtEl=document.getElementById('decisionDate');
  if(!dtEl.value.trim())dtEl.focus();else document.getElementById('itemSearch').focus();
}
function selDecision(encNo,encName,encId){
  const no=dc(encNo),name=dc(encName||''),id=dc(encId||'');
  document.getElementById('decisionNo').value=no;
  document.getElementById('decisionDropdown').classList.remove('open');
  const k=normDecisionNo(no);
  const pairs=collectDecisionPairs().filter(x=>x.k===k);
  const x=pairs.find(p=>p.name===name&&p.id===id)||pairs.sort(cmpDecNewest)[0];
  if(x)applyDecisionPair(x,true);else updateDecisionAlert();
  focusAfterDecision();
}
// لو الرقم المكتوب مطابق لقرار معروف: املا بقية الحقول (المريض لو فاضي + التاريخ لو فاضي)
function fillFromTypedDecision(){
  const noEl=document.getElementById('decisionNo');
  const no=noEl.value.trim();if(!no)return false;
  const k=normDecisionNo(no);
  const pairs=collectDecisionPairs().filter(x=>x.k===k).sort(cmpDecNewest);
  if(!pairs.length)return false;
  const pat=resolveCurrentPatient()||{name:document.getElementById('patientName').value.trim(),id:document.getElementById('patientId').value.trim()};
  const own=(pat.name||pat.id)?pairs.find(x=>isSamePatient({name:x.name,id:x.id},pat.name,pat.id)):null;
  applyDecisionPair(own||pairs[0],false);
  return true;
}
function onDecisionNoKeydown(e){
  const dd=document.getElementById('decisionDropdown');
  const items=dd.querySelectorAll('.autocomplete-item');
  if(e.key==='ArrowDown'&&items.length){dcIdx=Math.min(dcIdx+1,items.length-1);hlAc(items,dcIdx);e.preventDefault();return;}
  if(e.key==='ArrowUp'&&items.length){dcIdx=Math.max(dcIdx-1,0);hlAc(items,dcIdx);e.preventDefault();return;}
  if(e.key==='Escape'){dd.classList.remove('open');return;}
  if(e.key==='Enter'){
    e.preventDefault();
    if(dcIdx>=0&&items[dcIdx]){items[dcIdx].dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true}));return;}
    dd.classList.remove('open');
    fillFromTypedDecision();
    focusAfterDecision();
  }
}
function onDecisionDateKeydown(e){
  if(e.key!=='Enter')return;
  e.preventDefault();
  const el=e.target;
  const n=normDecisionDate(el.value);
  if(n===null){toast('تاريخ القرار لازم يكون بصيغة mm/yy — مثال: 03/26','error');return;}
  if(n)el.value=n;
  updateDecisionAlert();
  document.getElementById('itemSearch').focus();
}

// ═══════════════════════════════════════════════════════════════
// ══ RECEIPTS (الوارد) ════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let rcptNextId=1;
function addReceipt(){
  const name=(selRcptItem||document.getElementById('rcptItemSearch').value).trim();
  const qty=parseFloat(document.getElementById('rcptQty').value);
  const company=document.getElementById('rcptCompany').value.trim();
  const deliveryNo=document.getElementById('rcptDeliveryNo').value.trim();
  const orderNo=document.getElementById('rcptOrderNo').value.trim();
  const batch=document.getElementById('rcptBatch').value.trim();
  const expiry=document.getElementById('rcptExpiry').value;

  if(!name){toast('أدخل اسم الصنف','error');return;}
  if(!S.items.find(i=>i.name===name)){toast('هذا الصنف غير موجود — اختر من قائمة الأصناف فقط','error');return;}
  if(!qty||qty<=0){toast('أدخل كمية صحيحة','error');return;}
  if(!company){toast('أدخل اسم الشركة الموردة','error');return;}
  if(!deliveryNo){toast('أدخل رقم إذن التسليم','error');return;}
  if(!orderNo){toast('أدخل أمر التوريد','error');return;}

  const receipt={
    id:Date.now()+'_'+Math.random().toString(36).slice(2,8),
    itemName:name,
    qty:qty,
    company:company,
    deliveryNo:deliveryNo,
    orderNo:orderNo,
    date:S.date,
    batch:batch||'',
    expiry:expiry||''
  };
  S.receipts.push(receipt);
  S_receiptMonth=getMonthKey(receipt.date); // اعرض شهر الوارد الجديد تلقائياً

  // Update item stock
  const item=S.items.find(i=>i.name===name);
  if(item){
    item.stock=(item.stock||0)+qty;
    // ── تحديث كارت الصنف (الباتشات) ──
    if(batch){
      if(!item.batches)item.batches=[];
      if(!item.batchReceivedTotals)item.batchReceivedTotals={};
      const key=batch.trim().toLowerCase();
      const existing=item.batches.find(b=>b.batch.trim().toLowerCase()===key);
      if(existing){
        existing.qty=(existing.qty||0)+qty;
        if(expiry)existing.expiry=expiry; // لو دخلت تاريخ جديد لنفس الباتش، حدّثه
      }else{
        item.batches.push({batch:batch,expiry:expiry||'',qty:qty});
      }
      item.batchReceivedTotals[key]=(item.batchReceivedTotals[key]||0)+qty; // نفس الرقم اللي هيتحسب بعدين وقت المزامنة
    }
  }

  // Update inventory
  updateInventoryIn(S.date, name, qty);

  save();appendReceiptToCloud(receipt);renderReceipts();renderItemsGrid();renderInventory();
  clearReceiptForm();
  toast(`✓ تم تسجيل وارد ${qty} ${item?item.unit:''} من "${name}"`,'success');
  checkAndAlertStock(item?[item]:[]);
}

function clearReceiptForm(){
  document.getElementById('rcptItemSearch').value='';
  document.getElementById('rcptQty').value='';
  document.getElementById('rcptCompany').value='';
  document.getElementById('rcptDeliveryNo').value='';
  document.getElementById('rcptOrderNo').value='';
  document.getElementById('rcptBatch').value='';
  document.getElementById('rcptExpiry').value='';
  selRcptItem='';
}

// الشهر المختار حالياً لعرض الوارد — افتراضياً الشهر الحالي
let S_receiptMonth='';

let _receiptEditingId=null; // مفيش قيمة = مفيش تعديل شغال حاليًا

function renderReceipts(){
  // ── لو المستخدم فاتح تعديل دلوقتي، نتجاهل أي إعادة رسم قادمة من المزامنة السحابية
  // أو الحفظ التلقائي الدوري، عشان التعديل ميتقفلش لوحده تحت إيده ──
  if(_receiptEditingId)return;
  const tb=document.getElementById('receiptsBody');

  // تحديد الشهر الافتراضي = الشهر الحالي (أول مرة فقط)
  if(!S_receiptMonth){
    S_receiptMonth=getMonthKey(S.date||new Date().toISOString().slice(0,10));
  }

  // تحديث قائمة الشهور المتاحة في الـ dropdown
  renderReceiptMonthDropdown();

  if(!S.receipts.length){
    tb.innerHTML=`<tr><td colspan="10"><div class="empty-state"><div class="empty-state-icon">📥</div><div>لا توجد واردات مسجلة</div></div></td></tr>`;
    return;
  }

  // فلترة الوارد بالشهر المختار فقط
  const filtered=S.receipts.filter(r=>getMonthKey(r.date)===S_receiptMonth);
  const sorted=[...filtered].reverse();

  if(!sorted.length){
    tb.innerHTML=`<tr><td colspan="10"><div class="empty-state"><div class="empty-state-icon">📥</div><div>لا توجد واردات في هذا الشهر</div></div></td></tr>`;
    return;
  }

  tb.innerHTML=sorted.map((r,i)=>`<tr id="rcpt-row-${r.id}"${r.upa?' class="upa-done"':''}><td>${i+1}</td><td class="name-cell" id="rcpt-name-display-${r.id}">${r.itemName}</td><td><span class="qty-badge" id="rcpt-qty-display-${r.id}">${r.qty}</span></td><td id="rcpt-company-display-${r.id}">${r.company}</td><td id="rcpt-deliveryNo-display-${r.id}">${r.deliveryNo}</td><td id="rcpt-orderNo-display-${r.id}">${r.orderNo}</td><td id="rcpt-batch-display-${r.id}">${r.batch||'—'}</td><td id="rcpt-expiry-display-${r.id}">${r.expiry?fmtDate(r.expiry):'—'}</td><td>${fmtDate(r.date)}</td><td style="text-align:center;white-space:nowrap;"><button class="btn btn-sm upa-btn${r.upa?' on':''}" onclick="toggleReceiptUpa('${r.id}')" title="${r.upa?('نزل على سيستم UPA'+(r.upaDate?' بتاريخ '+fmtDate(r.upaDate):'')+' — اضغط للإلغاء'):'اضغط لتأكيد إن الوارد ده نزل على سيستم UPA'}">${r.upa?'✓ نزل UPA':'UPA'}</button> <button class="btn btn-sm btn-warn" onclick="openEditReceipt('${r.id}')" title="تعديل كل بيانات الوارد">✏ تعديل</button> <button class="btn btn-sm btn-danger" onclick="deleteReceipt('${r.id}')" title="حذف">✕ حذف</button></td></tr>`).join('');
}

// ═══════════════════════════════════════════════════════════════
// ══ RECEIPTS MONTH FILTER DROPDOWN ════════════════════════════
// ═══════════════════════════════════════════════════════════════
const RCPT_MONTH_NAMES=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function rcptMonthLabel(mk){
  if(!mk)return'';
  const parts=mk.split('-');
  const y=parts[0],mo=parseInt(parts[1]);
  return RCPT_MONTH_NAMES[mo-1]+' '+y;
}

function renderReceiptMonthDropdown(){
  // استخرج كل الشهور الموجودة فعلياً في الوارد + الشهر الحالي دايماً موجود
  const monthsSet=new Set();
  S.receipts.forEach(r=>monthsSet.add(getMonthKey(r.date)));
  monthsSet.add(getMonthKey(S.date||new Date().toISOString().slice(0,10)));
  const months=[...monthsSet].sort().reverse();

  const lbl=document.getElementById('rcptMddLabel');
  if(lbl)lbl.textContent=rcptMonthLabel(S_receiptMonth);

  _rcptMddMonths=months;
  fillRcptMddList(months, S_receiptMonth, '');
}

let _rcptMddMonths=[];

function fillRcptMddList(months, activeMk, q){
  const list=document.getElementById('rcptMddList');
  if(!list)return;
  const lq=(q||'').trim();
  const filtered=lq?months.filter(mk=>rcptMonthLabel(mk).includes(lq)||mk.includes(lq)):months;
  if(!filtered.length){
    list.innerHTML='<div class="ddd-no-result">لا توجد نتائج</div>';
    return;
  }
  list.innerHTML=filtered.map(function(mk){
    const cnt=S.receipts.filter(r=>getMonthKey(r.date)===mk).length;
    const isActive=mk===activeMk;
    const cls='ddd-item'+(isActive?' active':'');
    return '<div class="'+cls+'" onclick="pickReceiptMonth(\''+mk+'\')"><span>'+rcptMonthLabel(mk)+'</span><span class="ddd-count">'+cnt+' وارد</span></div>';
  }).join('');
}

function filterReceiptMonthDropdown(q){
  fillRcptMddList(_rcptMddMonths, S_receiptMonth, q);
}

function toggleReceiptMonthDropdown(){
  const panel=document.getElementById('rcptMddPanel');
  const sel=document.getElementById('rcptMddSelected');
  const arrow=document.getElementById('rcptMddArrow');
  const inp=document.getElementById('rcptMddSearchInput');
  if(!panel)return;
  const isOpen=panel.style.display!=='none';
  if(isOpen){
    panel.style.display='none';
    sel.classList.remove('open');
    arrow.classList.remove('open');
  } else {
    panel.style.display='block';
    sel.classList.add('open');
    arrow.classList.add('open');
    if(inp){inp.value='';inp.focus();}
    fillRcptMddList(_rcptMddMonths, S_receiptMonth, '');
  }
}

function pickReceiptMonth(mk){
  S_receiptMonth=mk;
  const panel=document.getElementById('rcptMddPanel');
  const sel=document.getElementById('rcptMddSelected');
  const arrow=document.getElementById('rcptMddArrow');
  if(panel)panel.style.display='none';
  if(sel)sel.classList.remove('open');
  if(arrow)arrow.classList.remove('open');
  renderReceipts();
}

// إغلاق قائمة شهور الوارد لو ضغط برّه
document.addEventListener('click',function(e){
  const wrap=document.getElementById('rcptMonthDropdownWrap');
  if(wrap&&!wrap.contains(e.target)){
    const panel=document.getElementById('rcptMddPanel');
    const sel=document.getElementById('rcptMddSelected');
    const arrow=document.getElementById('rcptMddArrow');
    if(panel)panel.style.display='none';
    if(sel)sel.classList.remove('open');
    if(arrow)arrow.classList.remove('open');
  }
});



function toggleReceiptUpa(id){
  const r=S.receipts.find(x=>String(x.id)===String(id));
  if(!r)return;
  if(r.upa){
    if(!confirm('إلغاء علامة "نزل على UPA" لهذا الوارد؟'))return;
    delete r.upa;delete r.upaDate;
  }else{
    r.upa=true;r.upaDate=new Date().toISOString().slice(0,10);
  }
  save();renderReceipts();
  toast(r.upa?'تم تسجيل إن الوارد نزل على سيستم UPA ✓':'تم إلغاء العلامة','success');
}
function deleteReceipt(id){
  if(!confirm('حذف هذا الوارد؟\nسيتم تعديل الجرد والمخزون تلقائياً.'))return;
  const idx=S.receipts.findIndex(r=>String(r.id)===String(id));
  if(idx<0)return;
  const r=S.receipts[idx];

  // ── 1. حذف السجل من القائمة ──
  S.receipts.splice(idx,1);

  // ── 2. إعادة بناء تأثير الوارد بالكامل للصنف (الجرد + الباتشات + المخزون) ──
  syncItemReceiptEffects(r.itemName);

  save();pushReceiptsToCloud();renderReceipts();renderItemsGrid();renderInventory();
  toast(`✓ تم حذف الوارد وإعادة حساب الجرد لـ "${r.itemName}"`,'success');
}

// إعادة بناء تأثير الوارد على صنف معيّن بالكامل من الصفر (الباتشات + "الوارد" في كل شهر جرد + المخزون)
// بتتنادى بعد أي تعديل/حذف/إضافة وارد — بتضمن إن كل حاجة متسقة مهما اتغيّر (حتى لو الصنف أو التاريخ نفسه اتغيّر)
// خصم كمية من تشغيلات الصنف بنظام FIFO (الأقرب لتاريخ الصلاحية بينخصم منه الأول)،
// بيتنادى مع كل عملية صرف عشان جدول التشغيلات في كارت الصنف يفضل مطابق لرصيد الصنف الحقيقي.
// بيرجّع مصفوفة بالتفاصيل اللي اتخصمت فعلاً (الباتش + الكمية + الصلاحية) عشان نقدر نرجعها بالظبط
// لو المريض اتحذف أو الصنف اتشال من اليومية بعد كده (بدل ما الباتشات تفضل ناقصة للأبد).
function deductBatchesFIFO(item,qty){
  const allocations=[];
  if(!item.batches||!item.batches.length||!qty||qty<=0)return allocations;
  let remaining=qty;
  const sorted=item.batches.slice().sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999'));
  for(let i=0;i<sorted.length&&remaining>0;i++){
    const b=sorted[i];
    if((b.qty||0)<=0)continue;
    const take=Math.min(b.qty,remaining);
    b.qty-=take;
    remaining-=take;
    allocations.push({batch:b.batch||'',expiry:b.expiry||'',qty:take});
  }
  item.batches=item.batches.filter(b=>(b.qty||0)>0); // شيل التشغيلات اللي خلصت خالص
  return allocations;
}

// عكس عملية الخصم أعلاه — بترجع كل كمية لباتشها الأصلي (وتعيد إنشاء الباتش لو كان اتشال خالص).
// بتتنادى لما نحذف مريض من اليومية أو نعدّل كمية صنف اتصرفت له قبل كده.
function restoreBatchAllocations(item,allocations){
  if(!item||!allocations||!allocations.length)return;
  if(!item.batches)item.batches=[];
  allocations.forEach(a=>{
    const key=(a.batch||'').trim().toLowerCase();
    let entry=item.batches.find(b=>(b.batch||'').trim().toLowerCase()===key);
    if(entry){
      entry.qty=(entry.qty||0)+a.qty;
      if(a.expiry&&!entry.expiry)entry.expiry=a.expiry;
    }else{
      item.batches.push({batch:a.batch||'',expiry:a.expiry||'',qty:a.qty});
    }
  });
}

function syncItemReceiptEffects(itemName){
  const item=S.items.find(i=>i.name===itemName);
  // 1) تحديث الباتشات بالفرق فقط (delta) من إجمالي الوارد الفعلي — مش استبدال كامل،
  //    عشان محافظين على أي كمية اتصرفت فعلاً (FIFO) أو أي باتش مضاف يدوياً من كارت الصنف
  if(item){
    if(!item.batchReceivedTotals)item.batchReceivedTotals={};
    if(!item.batches)item.batches=[];
    const newTotals={};
    const expiryByKey={};
    S.receipts.filter(r=>r.itemName===itemName && r.batch).forEach(r=>{
      const key=r.batch.trim().toLowerCase();
      newTotals[key]=(newTotals[key]||0)+r.qty;
      if(r.expiry)expiryByKey[key]={batch:r.batch,expiry:r.expiry};
      else if(!expiryByKey[key])expiryByKey[key]={batch:r.batch,expiry:''};
    });
    const allKeys=new Set([...Object.keys(newTotals),...Object.keys(item.batchReceivedTotals)]);
    allKeys.forEach(key=>{
      const newTotal=newTotals[key]||0;
      const oldTotal=item.batchReceivedTotals[key]||0;
      const delta=newTotal-oldTotal;
      let entry=item.batches.find(b=>(b.batch||'').trim().toLowerCase()===key);
      if(delta===0){
        if(entry&&expiryByKey[key]&&expiryByKey[key].expiry)entry.expiry=expiryByKey[key].expiry;
        return;
      }
      if(entry){
        entry.qty=Math.max(0,(entry.qty||0)+delta);
        if(expiryByKey[key]&&expiryByKey[key].expiry)entry.expiry=expiryByKey[key].expiry;
      }else if(delta>0){
        const meta=expiryByKey[key]||{batch:key,expiry:''};
        item.batches.push({batch:meta.batch,expiry:meta.expiry||'',qty:delta});
      }
      // لو الدلتا سالبة والباتش مش موجود أصلاً (كان اتشال يدوي قبل كده) — متعملش حاجة، عشان منرجعوش بكمية غلط
    });
    item.batches=item.batches.filter(b=>(b.qty||0)>0);
    item.batchReceivedTotals=newTotals;
  }
  // 2) إعادة حساب "الوارد" في كل شهر جرد له علاقة بالصنف ده (سواء فيه وارد دلوقتي أو كان فيه قبل كده)
  const months=new Set(S.receipts.filter(r=>r.itemName===itemName).map(r=>getMonthKey(r.date)));
  Object.keys(S.inventory).forEach(mk=>months.add(mk));
  months.forEach(mk=>{
    if(!S.inventory[mk])S.inventory[mk]={items:[],carriedFrom:''};
    const inv=S.inventory[mk];
    const row=inv.items.find(x=>x.name===itemName);
    const realIn=S.receipts.filter(r=>r.itemName===itemName&&getMonthKey(r.date)===mk).reduce((s,r)=>s+r.qty,0);
    if(row){
      row.in=realIn;
      row.balance=row.opening+row.in-row.out;
    }else{
      inv.items.push(computeFreshInventoryRow(mk,itemName));
    }
  });
  // 3) تحديث المخزون الحالي من رصيد آخر شهر جرد
  const latestMk=Object.keys(S.inventory).sort().pop();
  if(latestMk && S.inventory[latestMk] && item){
    const latestRow=S.inventory[latestMk].items.find(x=>x.name===itemName);
    if(latestRow)item.stock=Number(latestRow.balance)||0;
  }
}

function openEditReceipt(id){
  const r=S.receipts.find(x=>String(x.id)===String(id));
  if(!r)return;
  const row=document.getElementById('rcpt-row-'+id);
  if(!row)return;
  _receiptEditingId=id;
  const itemOptions=S.items.map(it=>`<option value="${it.name}"${it.name===r.itemName?' selected':''}>${it.name}</option>`).join('');
  row.cells[1].innerHTML=`<select id="rcpt-edit-name-${id}" style="width:100%;min-width:150px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">${itemOptions}</select>`;
  row.cells[2].innerHTML=`<input type="number" min="1" value="${r.qty}" id="rcpt-edit-qty-${id}" class="inline-qty" style="width:80px;">`;
  row.cells[3].innerHTML=`<input type="text" value="${(r.company||'').replace(/"/g,'&quot;')}" id="rcpt-edit-company-${id}" style="width:100%;min-width:110px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">`;
  row.cells[4].innerHTML=`<input type="text" value="${(r.deliveryNo||'').replace(/"/g,'&quot;')}" id="rcpt-edit-deliveryNo-${id}" style="width:100%;min-width:90px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">`;
  row.cells[5].innerHTML=`<input type="text" value="${(r.orderNo||'').replace(/"/g,'&quot;')}" id="rcpt-edit-orderNo-${id}" style="width:100%;min-width:90px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">`;
  row.cells[6].innerHTML=`<input type="text" value="${(r.batch||'').replace(/"/g,'&quot;')}" id="rcpt-edit-batch-${id}" placeholder="مثال: B2026-045" style="width:100%;min-width:100px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">`;
  row.cells[7].innerHTML=`<input type="date" value="${r.expiry||''}" id="rcpt-edit-expiry-${id}" style="width:100%;min-width:120px;padding:5px 7px;border:1.5px solid #D0D7E2;border-radius:6px;font-family:'Tajawal',sans-serif;font-size:13px;">`;
  row.cells[9].innerHTML=`<button class="btn btn-sm btn-primary" onclick="saveEditReceipt('${id}')">💾 حفظ</button> <button class="btn btn-sm" style="background:var(--light);color:var(--text2)" onclick="cancelEditReceipt()">إلغاء</button>`;
  document.getElementById('rcpt-edit-qty-'+id).addEventListener('keydown',e=>{if(e.key==='Enter')saveEditReceipt(id);if(e.key==='Escape')cancelEditReceipt();});
}

function cancelEditReceipt(){
  _receiptEditingId=null;
  renderReceipts();
}

function saveEditReceipt(id){
  const r=S.receipts.find(x=>String(x.id)===String(id));
  if(!r)return;
  const nameInp=document.getElementById('rcpt-edit-name-'+id);
  const qtyInp=document.getElementById('rcpt-edit-qty-'+id);
  const companyInp=document.getElementById('rcpt-edit-company-'+id);
  const deliveryInp=document.getElementById('rcpt-edit-deliveryNo-'+id);
  const orderInp=document.getElementById('rcpt-edit-orderNo-'+id);
  const batchInp=document.getElementById('rcpt-edit-batch-'+id);
  const expiryInp=document.getElementById('rcpt-edit-expiry-'+id);
  if(!nameInp||!qtyInp)return;

  const newName=nameInp.value;
  const newQty=parseFloat(qtyInp.value);
  const newCompany=companyInp.value.trim();
  const newDeliveryNo=deliveryInp.value.trim();
  const newOrderNo=orderInp.value.trim();
  const newBatch=batchInp.value.trim();
  const newExpiry=expiryInp.value;

  if(!S.items.find(i=>i.name===newName)){toast('هذا الصنف غير موجود','error');return;}
  if(!newQty||newQty<=0){toast('أدخل كمية صحيحة','error');return;}
  if(!newCompany){toast('أدخل اسم الشركة الموردة','error');return;}
  if(!newDeliveryNo){toast('أدخل رقم إذن التسليم','error');return;}
  if(!newOrderNo){toast('أدخل أمر التوريد','error');return;}

  const oldName=r.itemName;
  r.itemName=newName;
  r.qty=newQty;
  r.company=newCompany;
  r.deliveryNo=newDeliveryNo;
  r.orderNo=newOrderNo;
  r.batch=newBatch;
  r.expiry=newExpiry;

  // بنعيد بناء تأثير الوارد للصنف القديم والجديد (لو الصنف اتغيّر) عشان كل حاجة تفضل متسقة
  syncItemReceiptEffects(oldName);
  if(newName!==oldName)syncItemReceiptEffects(newName);

  _receiptEditingId=null; // خلصنا تعديل — مسموح للرسم يشتغل تاني عادي
  save();pushReceiptsToCloud();renderReceipts();renderItemsGrid();renderInventory();
  toast(`✓ تم تعديل بيانات الوارد بنجاح`,'success');
}

function exportReceiptsToExcel(){
  const monthReceipts=S.receipts.filter(r=>getMonthKey(r.date)===S_receiptMonth);
  if(!monthReceipts.length){toast('لا توجد واردات في هذا الشهر للتصدير','error');return;}
  const wb=XLSX.utils.book_new();
  const data=monthReceipts.map(r=>({
    'الصنف':r.itemName,
    'الكمية':r.qty,
    'الشركة':r.company,
    'إذن التسليم':r.deliveryNo,
    'أمر التوريد':r.orderNo,
    'رقم التشغيلة':r.batch||'',
    'تاريخ الانتهاء':r.expiry||'',
    'التاريخ':r.date
  }));
  const ws=XLSX.utils.json_to_sheet(data);
  ws['!cols']=[{wch:30},{wch:10},{wch:25},{wch:18},{wch:18},{wch:16},{wch:14},{wch:15}];
  const label=rcptMonthLabel(S_receiptMonth);
  XLSX.utils.book_append_sheet(wb,ws,'وارد '+label);
  XLSX.writeFile(wb,'وارد_'+S_receiptMonth+'.xlsx');
  toast('✓ تم تصدير وارد '+label+' إلى Excel','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ INVENTORY (الجرد الشهري) ═════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function getMonthKey(dateStr){
  const d=new Date(dateStr+'T00:00:00');
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
}

// المراجعة المركزية للمخزون: دفتر الجرد هو المرجع الموحد للرصيد الحالي.
// يتم إعادة حساب الوارد والمنصرف من سجلاتهما الفعلية، ثم مزامنة رصيد صفحة الأصناف
// مع رصيد أحدث شهر جرد. لا يتم تغيير أرصدة أول المدة التاريخية تلقائياً.
function reconcileInventoryState(){
  if(!S || !S.inventory || !S.items)return false;
  let changed=false;
  const allDays={...(S.daily||{}),...(S.archive||{})}; // الأرشيف هو النسخة المعتمدة إذا وُجد نفس اليوم في المصدرين
  const monthKeys=Object.keys(S.inventory).sort();
  monthKeys.forEach(mk=>{
    const inv=S.inventory[mk];
    if(!inv||!Array.isArray(inv.items))return;
    const monthIn={},monthOut={};
    const hasReceiptRecords=(S.receipts||[]).some(r=>r && getMonthKey(r.date)===mk);
    const monthDays=Object.keys(allDays).filter(d=>d.startsWith(mk));
    const hasDailyRecords=monthDays.some(d=>(allDays[d]||[]).length>0);
    (S.receipts||[]).forEach(r=>{
      if(r && r.itemName && getMonthKey(r.date)===mk){
        const q=Number(r.qty)||0;
        monthIn[r.itemName]=(monthIn[r.itemName]||0)+q;
      }
    });
    monthDays.forEach(d=>{
      (allDays[d]||[]).forEach(pat=>{
        Object.entries((pat&&pat.items)||{}).forEach(([name,qty])=>{
          const q=Number(qty)||0;
          monthOut[name]=(monthOut[name]||0)+q;
        });
      });
    });
    inv.items.forEach(row=>{
      const opening=Number(row.opening)||0;
      // لو الشهر مفيهوش تفاصيل معاملات محفوظة، احتفظ بإجماليات دفتر الجرد القديمة بدل تصفيرها.
      const realIn=hasReceiptRecords?(monthIn[row.name]||0):(Number(row.in)||0);
      const realOut=hasDailyRecords?(monthOut[row.name]||0):(Number(row.out)||0);
      const balance=opening+realIn-realOut;
      if(Number(row.in)!==realIn || Number(row.out)!==realOut || Number(row.balance)!==balance)changed=true;
      row.in=realIn;row.out=realOut;row.balance=balance;
    });
  });
  const latestMk=monthKeys.length?monthKeys[monthKeys.length-1]:'';
  if(latestMk){
    const latest=S.inventory[latestMk];
    S.items.forEach(it=>{
      let row=latest.items.find(r=>r.name===it.name);
      if(!row){
        const current=Number(it.stock)||0;
        const inQty=(S.receipts||[]).filter(r=>r.itemName===it.name&&getMonthKey(r.date)===latestMk).reduce((a,r)=>a+(Number(r.qty)||0),0);
        const outQty=Object.keys(allDays).filter(d=>d.startsWith(latestMk)).reduce((a,d)=>a= a+(allDays[d]||[]).reduce((b,p)=>b+(Number((p.items||{})[it.name])||0),0),0);
        const opening=current-inQty+outQty;
        row={name:it.name,opening,in:inQty,out:outQty,balance:current};
        latest.items.push(row);changed=true;
      }
      const stock=Number(row.balance)||0;
      if(Number(it.stock)!==stock){it.stock=stock;changed=true;}
    });
  }
  return changed;
}

// يحسب القيم الصحيحة لصف صنف معين في شهر معين من غير أي افتراضات — بيتستخدم لما نحتاج ننشئ صف جديد
// (سواء الشهر جديد كليًا، أو الصنف ده أول مرة يتحرك في شهر موجود بالفعل)
function computeFreshInventoryRow(monthKey, itemName){
  let inQty=0;
  S.receipts.forEach(r=>{
    if(r.itemName===itemName && getMonthKey(r.date)===monthKey)inQty+=r.qty;
  });
  let outQty=0;
  const allDaysSource={...S.daily,...S.archive};
  Object.keys(allDaysSource).filter(d=>d.startsWith(monthKey)).forEach(d=>{
    (allDaysSource[d]||[]).forEach(pat=>{
      if(pat.items[itemName])outQty+=pat.items[itemName];
    });
  });
  const it=S.items.find(i=>i.name===itemName);
  const stock=it?(it.stock||0):0;
  const opening=stock-inQty+outQty; // ممكن يبقى سالب = تسوية (تصفير يدوي) — عشان balance = opening+in-out يطابق رصيد الصنف دايماً
  return{name:itemName,opening,in:inQty,out:outQty,balance:stock};
}

function initInventoryMonth(monthKey){
  if(!S.inventory[monthKey]){
    S.inventory[monthKey]={items:[],carriedFrom:''};
  }
  const inv=S.inventory[monthKey];
  S.items.forEach(it=>{
    if(!inv.items.find(x=>x.name===it.name)){
      inv.items.push(computeFreshInventoryRow(monthKey,it.name));
    }
  });
}

function updateInventoryIn(dateStr, itemName, qty){
  const mk=getMonthKey(dateStr);
  if(!S.inventory[mk])S.inventory[mk]={items:[],carriedFrom:''};
  const inv=S.inventory[mk];
  const hadRowBefore=!!inv.items.find(x=>x.name===itemName);
  if(hadRowBefore){
    const row=inv.items.find(x=>x.name===itemName);
    row.in+=qty;
    row.balance=row.opening+row.in-row.out;
  }else{
    // صف جديد — احسبه من الصفر بدل افتراض رصيد أول مدة = صفر (ده بيشمل المعاملة الحالية تلقائي)
    inv.items.push(computeFreshInventoryRow(mk,itemName));
  }
}

function updateInventoryOut(dateStr, itemsObj, revert=false){
  if(revert){updateInventoryOutRevert(dateStr,itemsObj);return;}
  const mk=getMonthKey(dateStr);
  if(!S.inventory[mk])S.inventory[mk]={items:[],carriedFrom:''};
  const inv=S.inventory[mk];
  Object.entries(itemsObj).forEach(([name,qty])=>{
    const hadRowBefore=!!inv.items.find(x=>x.name===name);
    if(hadRowBefore){
      const row=inv.items.find(x=>x.name===name);
      row.out+=qty;
      row.balance=row.opening+row.in-row.out;
    }else{
      inv.items.push(computeFreshInventoryRow(mk,name));
    }
  });
}

function renderInventory(){
  const months=Object.keys(S.inventory).sort().reverse();
  const tabs=document.getElementById('invMonthTabs');

  if(!months.length){
    tabs.innerHTML='';
    document.getElementById('invHead').innerHTML='';
    document.getElementById('invBody').innerHTML='';
    document.getElementById('noInvMsg').style.display='block';
    return;
  }

  // Build month tabs
  tabs.innerHTML=months.map(mk=>{
    const [y,mo]=mk.split('-');
    const label=`${y}/${mo}`;
    const inv=S.inventory[mk];
    const carried=inv&&inv.carriedFrom?` <small style="font-size:10px;opacity:.8;">(من ${inv.carriedFrom})</small>`:'';
    return `<button class="month-tab${mk===S.activeInvMonth?' active':''}" onclick="switchInvMonth('${mk}')">${label}${carried}</button>`;
  }).join('');

  const mk=S.activeInvMonth||months[0];
  const inv=S.inventory[mk];
  if(!inv){document.getElementById('noInvMsg').style.display='block';return;}
  document.getElementById('noInvMsg').style.display='none';

  // ── جمع اليوميات الخاصة بهذا الشهر من S.daily + S.archive (اليوميات المؤرشفة كانت بتتجاهل قبل كده) ──
  const allDaysSource={...S.daily,...S.archive};
  const datesInMonth=Object.keys(allDaysSource).filter(d=>d.startsWith(mk)).sort();

  // بناء خريطة المنصرف لكل يوم
  const dailyOutMap={};
  const realOut={};
  datesInMonth.forEach(d=>{
    dailyOutMap[d]={};
    (allDaysSource[d]||[]).forEach(patient=>{
      Object.entries(patient.items).forEach(([name,qty])=>{
        dailyOutMap[d][name]=(dailyOutMap[d][name]||0)+qty;
        realOut[name]=(realOut[name]||0)+qty;
      });
    });
  });

  // ── مزامنة out و balance من اليوميات الفعلية ──
  inv.items.forEach(r=>{
    r.out=realOut[r.name]||0;
    r.balance=r.opening+r.in-r.out;
  });

  // Sort items by name
  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));

  // Calculate totals
  let totalIn=0,totalOut=0,totalBal=0;
  sorted.forEach(r=>{totalIn+=r.in;totalOut+=r.out;totalBal+=r.balance;});

  document.getElementById('inv-stat-items').textContent=sorted.length;
  document.getElementById('inv-stat-in').textContent=totalIn;
  document.getElementById('inv-stat-out').textContent=totalOut;
  document.getElementById('inv-stat-bal').textContent=totalBal;

  // build header
  const dateHeaders=datesInMonth.map(d=>`<th class="inv-day-col" title="${d}">${d.slice(5)}</th>`).join('');
  document.getElementById('invHead').innerHTML='<tr><th>#</th><th class="name-col">اسم الصنف</th><th>رصيد أول المدة</th><th>الوارد</th>'+dateHeaders+'<th>إجمالي المنصرف</th><th>الرصيد الحالي</th><th style="width:60px;">حذف</th></tr>';

  // build rows
  const rowsHtml=sorted.map((r,i)=>{
    const safeN=r.name.replace(/\\/g,'\\\\').replace(/'/g,"\\'");
    const dayCells=datesInMonth.map(d=>{
      const q=(dailyOutMap[d][r.name])||0;
      return q>0?'<td class="day-out-cell">'+q+'</td>':'<td class="day-out-cell zero">—</td>';
    }).join('');
    const bal=r.balance;
    const balClass=bal<=0?'bal-cell stock-alert-zero':bal<=LOW_STOCK_THRESHOLD?'bal-cell stock-alert-low':'bal-cell';
    const balContent=bal<=0?`<span class="stock-badge-zero">🔴 ${bal}</span>`:bal<=LOW_STOCK_THRESHOLD?`<span class="stock-badge-low">🟡 ${bal}</span>`:bal;
    return '<tr class="inv-row" onclick="if(event.target.tagName!==\'BUTTON\')toggleRowHighlight(this)"><td>'+(i+1)+'</td><td class="name-cell">'+r.name+'</td><td class="qty-cell">'+(r.opening<0?'<span style="color:var(--crimson);font-weight:800;" title="تسوية بالسالب (تصفير/تعديل يدوي للرصيد)">'+r.opening+'</span>':r.opening)+'</td><td class="qty-cell">'+r.in+'</td>'+dayCells+'<td class="out-cell">'+r.out+'</td><td class="'+balClass+'">'+balContent+'</td><td style="text-align:center;"><button class="btn btn-sm btn-danger" onclick="deleteInvItem(\''+mk+'\',\''+safeN+'\')">✕</button></td></tr>';
  }).join('');

  const totalDayCells=datesInMonth.map(d=>{
    const tot=Object.values(dailyOutMap[d]).reduce((s,v)=>s+v,0);
    return '<td><strong>'+(tot||'—')+'</strong></td>';
  }).join('');

  document.getElementById('invBody').innerHTML=rowsHtml+'<tr class="total-row"><td>—</td><td class="name-cell">الإجمالي</td><td>'+sorted.reduce((s,r)=>s+(r.opening||0),0)+'</td><td>'+totalIn+'</td>'+totalDayCells+'<td>'+totalOut+'</td><td>'+totalBal+'</td><td></td></tr>';
}

function switchInvMonth(mk){
  S.activeInvMonth=mk;
  renderInventory();
}

function deleteInvItem(mk,itemName){
  const inv=S.inventory[mk];
  if(!inv)return;
  if(!confirm('حذف "'+itemName+'" من جرد هذا الشهر؟\nسيتم حذفه من الجرد فقط وليس من قائمة الأصناف.'))return;
  inv.items=inv.items.filter(r=>r.name!==itemName);
  save();renderInventory();
  toast('تم حذف "'+itemName+'" من الجرد','success');
}

// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ══ BULK EDIT OPENING BALANCES MODAL ═════════════════════════
// ═══════════════════════════════════════════════════════════════
let _editAllOpeningMk='';
let _editAllOpeningItems=[];

function openEditAllOpeningModal(){
  const mk=S.activeInvMonth||Object.keys(S.inventory).sort().reverse()[0];
  if(!mk){toast('اختر شهراً أولاً','error');return;}
  const inv=S.inventory[mk];
  if(!inv||!inv.items.length){toast('لا توجد بيانات لهذا الشهر','error');return;}
  _editAllOpeningMk=mk;
  const [y,mo]=mk.split('-');
  document.getElementById('editAllOpeningTitle').textContent='✏️ تعديل أرصدة أول المدة — '+y+'/'+mo;
  document.getElementById('editOpeningSearch').value='';
  document.getElementById('editOpeningChangeCount').textContent='';
  _editAllOpeningItems=inv.items.map(r=>({
    name:r.name,opening:r.opening,in:r.in,out:r.out,balance:r.balance,_new:r.opening
  })).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  renderEditOpeningTable('');
  document.getElementById('editAllOpeningModal').classList.add('open');
  setTimeout(()=>{const f=document.querySelector('#editAllOpeningTable tbody input');if(f)f.focus();},120);
}

function renderEditOpeningTable(q){
  const lq=(q||'').trim();
  const filtered=lq?_editAllOpeningItems.filter(r=>r.name.includes(lq)):_editAllOpeningItems;
  const tb=document.getElementById('editAllOpeningBody');
  if(!filtered.length){tb.innerHTML='<tr><td colspan="4" style="text-align:center;padding:20px;color:var(--text3);">لا توجد نتائج</td></tr>';return;}
  tb.innerHTML=filtered.map((r,i)=>{
    const realIdx=_editAllOpeningItems.indexOf(r);
    const changed=r._new!==r.opening;
    const newBal=r._new+r.in-r.out;
    return '<tr id="eao-row-'+realIdx+'" style="'+(changed?'background:rgba(201,168,76,0.09);':'')+'">'
      +'<td>'+(i+1)+'</td>'
      +'<td style="text-align:right;font-weight:700;">'+(changed?'<span style="color:var(--gold);">★ </span>':'')+r.name+'</td>'
      +'<td style="text-align:center;">'
        +'<input class="inline-qty" id="eao-inp-'+realIdx+'" type="number" min="0" value="'+r._new+'"'
        +' oninput="onEaoInput('+realIdx+',this.value)"'
        +' onkeydown="onEaoKey(event,'+realIdx+')"'
        +' style="width:90px;font-size:15px;'+(changed?'border-color:var(--gold);background:#fffdf0;':'')+';">'
      +'</td>'
      +'<td id="eao-bal-'+realIdx+'" style="text-align:center;font-weight:700;color:'+(newBal<=0?'var(--crimson)':newBal<=LOW_STOCK_THRESHOLD?'var(--gold)':'var(--sage)')+';">'
        +newBal
      +'</td>'
      +'</tr>';
  }).join('');
}

function onEaoInput(idx,val){
  const n=parseFloat(val);
  if(isNaN(n)||n<0)return;
  _editAllOpeningItems[idx]._new=n;
  const r=_editAllOpeningItems[idx];
  const newBal=n+r.in-r.out;
  const balCell=document.getElementById('eao-bal-'+idx);
  if(balCell){
    balCell.textContent=newBal;
    balCell.style.color=newBal<=0?'var(--crimson)':newBal<=LOW_STOCK_THRESHOLD?'var(--gold)':'var(--sage)';
  }
  const inp=document.getElementById('eao-inp-'+idx);
  if(inp){const ch=n!==r.opening;inp.style.borderColor=ch?'var(--gold)':'';inp.style.background=ch?'#fffdf0':'';}
  const row=document.getElementById('eao-row-'+idx);
  if(row)row.style.background=n!==r.opening?'rgba(201,168,76,0.09)':'';
  const total=_editAllOpeningItems.filter(x=>x._new!==x.opening).length;
  const cc=document.getElementById('editOpeningChangeCount');
  if(cc)cc.textContent=total>0?'تم تعديل '+total+' صنف':'';
}

function onEaoKey(e,idx){
  if(e.key==='Enter'){e.preventDefault();const next=document.getElementById('eao-inp-'+(idx+1));if(next)next.focus();else saveAllOpeningEdits();}
  if(e.key==='Escape'){e.preventDefault();closeModal('editAllOpeningModal');}
}

function filterEditOpeningTable(){
  renderEditOpeningTable(document.getElementById('editOpeningSearch').value);
}

function saveAllOpeningEdits(){
  const inv=S.inventory[_editAllOpeningMk];
  if(!inv)return;
  let changed=0;
  _editAllOpeningItems.forEach(r=>{
    if(r._new===r.opening)return;
    const invRow=inv.items.find(x=>x.name===r.name);
    if(!invRow)return;
    const diff=r._new-invRow.opening;
    invRow.opening=r._new;
    invRow.balance=invRow.opening+invRow.in-invRow.out;
    const it=S.items.find(i=>i.name===r.name);
    if(it)it.stock=Math.max(0,(it.stock||0)+diff);
    changed++;
  });
  if(!changed){toast('لم تتم أي تعديلات','info');closeModal('editAllOpeningModal');return;}
  save();
  closeModal('editAllOpeningModal');
  renderInventory();
  renderItemsGrid();
  toast('✓ تم حفظ '+changed+' تعديل على أرصدة أول المدة','success');
}

// ══ EDIT OPENING BALANCE (رصيد أول المدة) ════════════════════
// ═══════════════════════════════════════════════════════════════
let _openingEditActive=null;

function startEditOpening(mk, itemName, rowIdx, currentVal){
  if(_openingEditActive) cancelOpeningEdit(false);
  _openingEditActive={mk,name:itemName,rowIdx};
  const cell=document.getElementById('inv-open-'+rowIdx);
  if(!cell)return;
  cell.innerHTML='<div class="opening-inline-wrap">'
    +'<input class="opening-inline-input" id="opening-inp-'+rowIdx+'"'
    +' type="number" min="0" value="'+currentVal+'"'
    +' onkeydown="onOpeningKey(event,\''+mk+'\',\''+encodeURIComponent(itemName)+'\','+rowIdx+')"'
    +' onclick="event.stopPropagation()">'
    +'<button class="btn-opening-save" onclick="saveOpeningEdit(\''+mk+'\',\''+encodeURIComponent(itemName)+'\','+rowIdx+')" title="حفظ">✓</button>'
    +'<button class="btn-opening-cancel" onclick="cancelOpeningEdit(true)" title="إلغاء">✕</button>'
    +'</div>';
  const inp=document.getElementById('opening-inp-'+rowIdx);
  if(inp){inp.focus();inp.select();}
}

function onOpeningKey(e,mk,safeN,rowIdx){
  if(e.key==='Enter'){e.preventDefault();saveOpeningEdit(mk,safeN,rowIdx);}
  if(e.key==='Escape'){e.preventDefault();cancelOpeningEdit(true);}
  e.stopPropagation();
}

function saveOpeningEdit(mk,safeN,rowIdx){
  const itemName=decodeURIComponent(safeN);
  const inp=document.getElementById('opening-inp-'+rowIdx);
  if(!inp)return;
  const newOpening=parseFloat(inp.value);
  if(isNaN(newOpening)||newOpening<0){toast('أدخل رقماً صحيحاً 0 أو أكثر','error');inp.focus();return;}
  const inv=S.inventory[mk];
  if(!inv)return;
  const row=inv.items.find(r=>r.name===itemName);
  if(!row)return;
  const oldOpening=row.opening;
  row.opening=newOpening;
  row.balance=row.opening+row.in-row.out;
  const diff=newOpening-oldOpening;
  const it=S.items.find(i=>i.name===itemName);
  if(it)it.stock=Math.max(0,(it.stock||0)+diff);
  _openingEditActive=null;
  save();
  // تحديث خلية رصيد أول المدة
  const cell=document.getElementById('inv-open-'+rowIdx);
  if(cell){
    cell.innerHTML='<span class="opening-val" id="inv-open-val-'+rowIdx+'">'+newOpening+'</span>';
    cell.ondblclick=function(){startEditOpening(mk,itemName,rowIdx,newOpening);};
  }
  // تحديث خلية الرصيد الحالي
  const balCell=document.getElementById('inv-bal-'+rowIdx);
  if(balCell){
    const bal=row.balance;
    balCell.className=bal<=0?'bal-cell stock-alert-zero':bal<=LOW_STOCK_THRESHOLD?'bal-cell stock-alert-low':'bal-cell';
    balCell.innerHTML=bal<=0?'<span class="stock-badge-zero">\uD83D\uDD34 '+bal+'</span>':bal<=LOW_STOCK_THRESHOLD?'<span class="stock-badge-low">\uD83D\uDFE1 '+bal+'</span>':bal;
    balCell.classList.add('bal-updated');
    setTimeout(()=>balCell.classList.remove('bal-updated'),700);
  }
  // تحديث إجمالي أول المدة
  const tc=document.getElementById('inv-total-opening');
  if(tc)tc.textContent=inv.items.reduce((s,r)=>s+(r.opening||0),0);
  // تحديث إحصائية الرصيد
  const bs=document.getElementById('inv-stat-bal');
  if(bs)bs.textContent=inv.items.reduce((s,r)=>s+r.balance,0);
  toast('\u2713 تم تعديل رصيد أول المدة لـ "'+itemName+'" من '+oldOpening+' إلى '+newOpening,'success');
}

function cancelOpeningEdit(rerender){
  if(!_openingEditActive)return;
  const {mk,name,rowIdx}=_openingEditActive;
  _openingEditActive=null;
  if(rerender){
    const inv=S.inventory[mk];
    const row=inv?inv.items.find(r=>r.name===name):null;
    const val=row?row.opening:0;
    const cell=document.getElementById('inv-open-'+rowIdx);
    if(cell){
      cell.innerHTML='<span class="opening-val" id="inv-open-val-'+rowIdx+'">'+val+'</span>';
      cell.ondblclick=function(){startEditOpening(mk,name,rowIdx,val);};
    }
  }
}

function carryOverInventory(){
  const mk=S.activeInvMonth;
  if(!mk){toast('اختر الشهر المراد ترحيله أولاً','error');return;}
  const lastInv=S.inventory[mk];
  if(!lastInv||!lastInv.items.length){toast('لا يوجد بيانات جرد في هذا الشهر','error');return;}

  // احسب الـ out الفعلي من اليوميات (الحالية + المؤرشفة) عشان الـ balance يبقى صح
  const allDaysSrc={...S.daily,...S.archive};
  const datesInMonth=Object.keys(allDaysSrc).filter(d=>d.startsWith(mk));
  const realOut={};
  datesInMonth.forEach(d=>{
    (allDaysSrc[d]||[]).forEach(patient=>{
      Object.entries(patient.items).forEach(([name,qty])=>{
        realOut[name]=(realOut[name]||0)+qty;
      });
    });
  });
  // حدّث out وbalance قبل الترحيل
  lastInv.items.forEach(r=>{
    r.out=realOut[r.name]||r.out||0;
    r.balance=r.opening+r.in-r.out;
  });

  // Calculate next month
  const [y,mo]=mk.split('-').map(Number);
  let ny=y,nm=mo+1;
  if(nm>12){nm=1;ny++;}
  const nextMonth=`${ny}-${String(nm).padStart(2,'0')}`;

  const msg=S.inventory[nextMonth]
    ?`يوجد جرد مسجل بالفعل لشهر ${nextMonth}.\nهل تريد الكتابة فوقه وترحيل أرصدة شهر ${mk} إليه؟`
    :`ترحيل أرصدة شهر ${mk} إلى شهر ${nextMonth}؟\nسيتم الاحتفاظ بجرد شهر ${mk} في الأرشيف.`;
  if(!confirm(msg))return;

  // احفظ snapshot الشهر الحالي في الأرشيف
  if(!S.archiveInventory)S.archiveInventory={};
  S.archiveInventory['inv-'+mk]={
    items:JSON.parse(JSON.stringify(lastInv.items)),
    monthKey:mk,
    archivedAt:new Date().toISOString(),
    type:'inventory-snapshot'
  };

  // أنشئ الشهر الجديد بأرصدة أول المدة من الرصيد الحالي
  const newItems=lastInv.items.map(r=>({
    name:r.name,
    opening:Number(r.balance)||0,
    in:0,
    out:0,
    balance:Number(r.balance)||0
  }));

  // أضف أي أصناف موجودة في S.items لكن ملهاش سجل
  S.items.forEach(it=>{
    if(!newItems.find(x=>x.name===it.name)){
      newItems.push({name:it.name,opening:0,in:0,out:0,balance:0});
    }
  });

  S.inventory[nextMonth]={items:newItems,carriedFrom:mk};

  // حدّث stock كل صنف
  newItems.forEach(r=>{
    const item=S.items.find(i=>i.name===r.name);
    if(item)item.stock=r.opening;
  });

  S.activeInvMonth=nextMonth;
  save();renderInventory();renderItemsGrid();
  toast(`✓ تم ترحيل أرصدة شهر ${mk} إلى شهر ${nextMonth}`,'success');
}

function exportInventoryToExcel(){
  const mk=S.activeInvMonth;
  const inv=S.inventory[mk];
  if(!inv||!inv.items.length){toast('لا توجد بيانات للتصدير','error');return;}

  // جمع اليوميات الخاصة بهذا الشهر (الحالية + المؤرشفة)
  const allDaysSrcXL={...S.daily,...S.archive};
  const datesInMonth=Object.keys(allDaysSrcXL).filter(d=>d.startsWith(mk)).sort();
  const dailyOutMap={};
  datesInMonth.forEach(d=>{
    dailyOutMap[d]={};
    (allDaysSrcXL[d]||[]).forEach(patient=>{
      Object.entries(patient.items).forEach(([name,qty])=>{
        dailyOutMap[d][name]=(dailyOutMap[d][name]||0)+qty;
      });
    });
  });

  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  const wb=XLSX.utils.book_new();

  const data=sorted.map(r=>{
    const row={
      'اسم الصنف':r.name,
      'رصيد أول المدة':r.opening,
      'الوارد':r.in
    };
    datesInMonth.forEach(d=>{
      row[d]=(dailyOutMap[d][r.name])||0;
    });
    row['إجمالي المنصرف']=r.out;
    row['الرصيد الحالي']=r.balance;
    return row;
  });

  // صف الإجمالي
  const totalRow={'اسم الصنف':'الإجمالي','رصيد أول المدة':sorted.reduce((s,r)=>s+(r.opening||0),0),'الوارد':sorted.reduce((s,r)=>s+r.in,0)};
  datesInMonth.forEach(d=>{
    totalRow[d]=Object.values(dailyOutMap[d]).reduce((s,v)=>s+v,0);
  });
  totalRow['إجمالي المنصرف']=sorted.reduce((s,r)=>s+r.out,0);
  totalRow['الرصيد الحالي']=sorted.reduce((s,r)=>s+r.balance,0);
  data.push(totalRow);

  const ws=XLSX.utils.json_to_sheet(data);
  const colWidths=[{wch:35},{wch:15},{wch:12}];
  datesInMonth.forEach(()=>colWidths.push({wch:10}));
  colWidths.push({wch:15},{wch:15});
  ws['!cols']=colWidths;
  ws['!views']=[{rightToLeft:true}];
  XLSX.utils.book_append_sheet(wb,ws,`جرد_${mk}`);
  XLSX.writeFile(wb,`جرد_${mk}.xlsx`);
  toast('✓ تم تصدير ملف Excel','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ DAILY REGISTER ════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let dailyPage=0;
let dailySelectedIdx=new Set();
const PAGE_SIZE=27;

// تظليل/إلغاء تظليل صف بلمسة واحدة — مفيد للمتابعة البصرية أثناء الصرف أو الجرد
function toggleRowHighlight(tr){
  if(!tr)return;
  tr.classList.toggle('row-highlighted');
}

function renderDaily(){
  // Reset filters
  const resultsDiv=document.getElementById('itemSearchResults');
  if(resultsDiv){resultsDiv.style.display='none';resultsDiv.innerHTML='';}
  // Reset any hidden columns/rows from previous item filter
  document.querySelectorAll('#dailyHead th, #dailyBody td').forEach(el=>el.style.display='');
  document.querySelectorAll('#dailyBody .patient-row').forEach(r=>r.classList.remove('hidden-row'));

  const days=Object.keys(S.daily).sort().reverse();
  const tabs=document.getElementById('dailyTabs');
  if(!S.activeDay&&days.length)S.activeDay=days[0];
  const ad=S.activeDay||S.date;
  
  // الكود المُعدل لإظهار التابات بدلاً من مسحها
  // تحديث الـ dropdown بدل الـ tabs
  tabs.innerHTML=''; // الـ div المخفي — مش بنستخدمه
  renderDayDropdown(days, ad);
  
  document.getElementById('dailyDateLabel').textContent='يومية '+(ad?fmtDate(ad):'---');
  // Update print header date
  const ph=document.getElementById('printHeaderDate');
  if(ph)ph.textContent='📅 '+( ad?fmtDate(ad):'');
  const data=S.daily[ad]||[];
  const head=document.getElementById('dailyHead');const body=document.getElementById('dailyBody');
  const noMsg=document.getElementById('noDailyMsg');const wrap=document.getElementById('dailyCard').querySelector('.daily-wrap');
  if(!data.length){head.innerHTML='';body.innerHTML='';noMsg.style.display='block';wrap.style.display='none';document.getElementById('dailyPagination').innerHTML='';return;}
  noMsg.style.display='none';wrap.style.display='';
  const allItems=getItems(data);
  const totals={};allItems.forEach(n=>totals[n]=0);
  data.forEach(row=>{allItems.forEach(n=>{totals[n]+=(row.items[n]||0);});});
  dailySelectedIdx.clear();updateTransferBtnState();
  head.innerHTML=`<tr><th class="sel-col" style="width:34px;text-align:center;"><input type="checkbox" id="dailySelectAll" onchange="toggleSelectAllDaily(this.checked)"></th><th class="num-col">#</th><th class="name-col">اسم المريض</th><th class="id-col">الرقم القومي</th><th class="dec-col">رقم القرار</th><th class="dec-col">تاريخ القرار</th>${allItems.map(n=>`<th class="item-col">${n}</th>`).join('')}<th class="edit-col">تعديل</th></tr>`;
  body.innerHTML=data.map((row,i)=>`<tr class="patient-row" onclick="if(event.target.tagName!=='INPUT'&&event.target.tagName!=='BUTTON')toggleRowHighlight(this)"><td style="text-align:center;"><input type="checkbox" class="daily-row-check" data-idx="${i}" onchange="toggleDailyRowSelect(${i},this.checked)"></td><td>${i+1}</td><td class="name-cell">${row.patientName}</td><td>${row.patientId||'—'}</td><td class="dec-col">${escHtml(row.decisionNo)||'—'}</td><td class="dec-col">${escHtml(row.decisionDate)||'—'}</td>${allItems.map(n=>{const q=row.items[n]||0;return`<td>${q?`<span class="qty-badge">${q}</span>`:'<span class="qty-badge zero">—</span>'}</td>`;}).join('')}<td class="edit-col"><div style="display:flex;gap:4px;justify-content:center;"><button class="btn btn-sm btn-warn" onclick="openEditPatient('${ad}',${i})" title="تعديل بيانات المريض">✏ تعديل</button><button class="btn btn-sm btn-outline" onclick="printPatientReceiptA4('${ad}',${i})" title="طباعة إيصال المريض">🖨 فاتورة</button></div></td></tr>`).join('');
  body.innerHTML+=`<tr class="total-row"><td></td><td>—</td><td class="name-cell" style="font-weight:700;">الإجمالي</td><td></td><td class="dec-col"></td><td class="dec-col"></td>${allItems.map(n=>`<td><strong>${totals[n]}</strong></td>`).join('')}<td class="edit-col"></td></tr>`;
  document.getElementById('dailyPagination').innerHTML='';
  filterDaily(document.getElementById('dailySearch').value||'');
}

function renderPagination(totalPages,totalRows){
  const pg=document.getElementById('dailyPagination');
  if(!pg)return;
  if(totalPages<=1){pg.innerHTML='';return;}
  const start=dailyPage*PAGE_SIZE+1;
  const end=Math.min((dailyPage+1)*PAGE_SIZE,totalRows);
  let dots='';
  const maxDots=7;
  if(totalPages<=maxDots){
    for(let i=0;i<totalPages;i++)dots+=`<button class="page-dot${i===dailyPage?' active':''}" onclick="goPage(${i})">${i+1}</button>`;
  } else {
    const range=[];
    range.push(0);
    if(dailyPage>2)range.push('…');
    for(let i=Math.max(1,dailyPage-1);i<=Math.min(totalPages-2,dailyPage+1);i++)range.push(i);
    if(dailyPage<totalPages-3)range.push('…');
    range.push(totalPages-1);
    dots=range.map(v=>v==='…'?`<span style="color:var(--text3);padding:0 2px">…</span>`:`<button class="page-dot${v===dailyPage?' active':''}" onclick="goPage(${v})">${v+1}</button>`).join('');
  }
  pg.innerHTML=`<div class="pagination-wrap"><button class="btn-page" onclick="changePage(-1)" ${dailyPage===0?'disabled':''}>→ السابق</button><div class="page-dots">${dots}</div><button class="btn-page" onclick="changePage(1)" ${dailyPage===totalPages-1?'disabled':''}>التالي ←</button></div><div style="text-align:center;margin-top:4px;font-size:12px;color:var(--text3);">المرضى ${start} – ${end} من إجمالي ${totalRows} مريض · صفحة ${dailyPage+1} من ${totalPages}</div>`;
}

function changePage(dir){dailyPage+=dir;renderDaily();}
function goPage(n){dailyPage=n;renderDaily();}

// ═══════════════════════════════════════════════════════════════
// ══ TRANSFER SELECTED PATIENTS TO ANOTHER DAILY ═══════════════════
// ═══════════════════════════════════════════════════════════════
function toggleDailyRowSelect(i,checked){
  if(checked)dailySelectedIdx.add(i);else dailySelectedIdx.delete(i);
  const all=document.querySelectorAll('#dailyBody .daily-row-check');
  const selAll=document.getElementById('dailySelectAll');
  if(selAll)selAll.checked=all.length>0&&dailySelectedIdx.size===all.length;
  updateTransferBtnState();
}
function toggleSelectAllDaily(checked){
  document.querySelectorAll('#dailyBody .daily-row-check').forEach(cb=>{
    cb.checked=checked;
    const i=parseInt(cb.dataset.idx,10);
    if(checked)dailySelectedIdx.add(i);else dailySelectedIdx.delete(i);
  });
  updateTransferBtnState();
}
function updateTransferBtnState(){
  const btn=document.getElementById('transferSelectedBtn');
  if(!btn)return;
  const n=dailySelectedIdx.size;
  if(n>0){
    btn.disabled=false;
    btn.style.background='linear-gradient(135deg,var(--gold),var(--gold2))';
    btn.style.color='var(--navy)';
    btn.style.cursor='pointer';
    btn.textContent=`↪ ترحيل المحدد (${n}) ليومية أخرى`;
  }else{
    btn.disabled=true;
    btn.style.background='var(--light)';
    btn.style.color='var(--text3)';
    btn.style.cursor='not-allowed';
    btn.textContent='↪ ترحيل المحدد ليومية أخرى';
  }
}
function openTransferModal(){
  if(!dailySelectedIdx.size){toast('اختر مريضاً واحداً على الأقل أولاً','error');return;}
  const ad=S.activeDay||S.date;
  const names=Array.from(dailySelectedIdx).sort((a,b)=>a-b).map(i=>(S.daily[ad][i]||{}).patientName).filter(Boolean);
  document.getElementById('transferFromLabel').textContent='من يومية: '+fmtDate(ad);
  document.getElementById('transferNamesList').innerHTML=names.map(n=>`<span class="qty-badge" style="margin:2px 4px 2px 0;">${n}</span>`).join('');
  document.getElementById('transferTargetDate').value='';
  document.getElementById('transferDailyModal').classList.add('open');
}
function executeTransferSelected(){
  const ad=S.activeDay||S.date;
  const targetDate=document.getElementById('transferTargetDate').value;
  if(!targetDate){toast('اختر التاريخ المطلوب الترحيل إليه','error');return;}
  if(targetDate===ad){toast('اختر يوماً مختلفاً عن اليومية الحالية','error');return;}
  if(!S.daily[ad]||!dailySelectedIdx.size){toast('لا يوجد مرضى محددين','error');return;}

  const sameMonth=getMonthKey(ad)===getMonthKey(targetDate);
  if(!S.daily[targetDate])S.daily[targetDate]=[];
  // الترتيب التصاعدي: الأسماء بتتضاف تحت اليومية الموجودة بنفس ترتيبها الأصلي
  const idxAsc=Array.from(dailySelectedIdx).sort((a,b)=>a-b);
  let movedCount=0;
  idxAsc.forEach(i=>{
    const row=S.daily[ad][i];
    if(!row)return;
    if(!sameMonth){
      updateInventoryOut(ad,row.items,true);
      updateInventoryOut(targetDate,row.items);
    }
    S.daily[targetDate].push(row);
    movedCount++;
  });
  // الحذف من اليومية الأصلية تنازلي عشان الـ splice يفضل سليم
  idxAsc.slice().reverse().forEach(i=>{if(S.daily[ad][i])S.daily[ad].splice(i,1);});
  let dayRemoved=false;
  if(!S.daily[ad].length){delete S.daily[ad];dayRemoved=true;}

  dailySelectedIdx.clear();
  if(dayRemoved){
    const days=Object.keys(S.daily).sort().reverse();
    S.activeDay=days[0]||'';
  }
  save();pushDailyDayToCloud(ad);pushDailyDayToCloud(targetDate);closeModal('transferDailyModal');
  renderDaily();updateStats();renderInventory();
  toast(`تم ترحيل ${movedCount} مريض إلى يومية ${fmtDate(targetDate)} ✓`,'success');
}
// ═══════════════════════════════════════════════════════════════
// ══ DAILY DAY DROPDOWN ════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let _dddDays=[];

function renderDayDropdown(days, activeDay){
  _dddDays=days;
  // تحديث الـ label
  const lbl=document.getElementById('dddLabel');
  if(lbl)lbl.textContent=activeDay?fmtDate(activeDay):'اختر يوم...';
  // ملء القائمة
  fillDddList(days, activeDay, '');
}

function fillDddList(days, activeDay, q){
  const list=document.getElementById('dddList');
  if(!list)return;
  const lq=(q||'').trim();
  const filtered=lq?days.filter(d=>d.includes(lq)||fmtDate(d).includes(lq)):days;
  if(!filtered.length){
    list.innerHTML='<div class="ddd-no-result">لا توجد نتائج</div>';
    return;
  }
  list.innerHTML=filtered.map(function(d){
    const cnt=(S.daily[d]||[]).length;
    const isActive=d===activeDay;
    const cls='ddd-item'+(isActive?' active':'');
    return '<div class="'+cls+'" onclick="pickDay(\''+d+'\')"><span>'+fmtDate(d)+'</span><span class="ddd-count">'+cnt+' مريض</span></div>';
  }).join('');
}

function filterDayDropdown(q){
  const ad=S.activeDay||S.date;
  fillDddList(_dddDays, ad, q);
}

function toggleDayDropdown(){
  const panel=document.getElementById('dddPanel');
  const sel=document.getElementById('dddSelected');
  const arrow=document.getElementById('dddArrow');
  const inp=document.getElementById('dddSearchInput');
  if(!panel)return;
  const isOpen=panel.style.display!=='none';
  if(isOpen){
    panel.style.display='none';
    sel.classList.remove('open');
    arrow.classList.remove('open');
  } else {
    panel.style.display='block';
    sel.classList.add('open');
    arrow.classList.add('open');
    if(inp){inp.value='';inp.focus();}
    fillDddList(_dddDays, S.activeDay||S.date, '');
  }
}

function pickDay(d){
  // إغلاق القائمة
  const panel=document.getElementById('dddPanel');
  const sel=document.getElementById('dddSelected');
  const arrow=document.getElementById('dddArrow');
  if(panel)panel.style.display='none';
  if(sel)sel.classList.remove('open');
  if(arrow)arrow.classList.remove('open');
  // تبديل اليوم
  switchDay(d);
}

// إغلاق الـ dropdown لو ضغط برّه
document.addEventListener('click',function(e){
  const wrap=document.getElementById('dailyDayDropdownWrap');
  if(wrap&&!wrap.contains(e.target)){
    const panel=document.getElementById('dddPanel');
    const sel=document.getElementById('dddSelected');
    const arrow=document.getElementById('dddArrow');
    if(panel)panel.style.display='none';
    if(sel)sel.classList.remove('open');
    if(arrow)arrow.classList.remove('open');
  }
});

function switchDay(d){
  S.activeDay=d;dailyPage=0;
  renderDaily();
  updateStats();
  // لو فيه بحث بالصنف نشط، أعد تشغيله على اليوم الجديد
  const dis=document.getElementById('dailyItemSearch');
  if(dis&&dis.value.trim())filterDailyByItem(dis.value);
  // لو فيه بحث بالاسم نشط، أعد تشغيله
  const ds=document.getElementById('dailySearch');
  if(ds&&ds.value.trim())filterDaily(ds.value);
}
function filterDaily(q){
  // البحث في اليومية الحالية فقط — باسم المريض
  const lq=q.trim().toLowerCase();
  document.querySelectorAll('#dailyBody .patient-row').forEach(r=>{
    const n=r.querySelector('.name-cell').textContent.toLowerCase();
    r.classList.toggle('hidden-row', lq && !n.includes(lq));
  });
}

function filterDailyByItem(q){
  const lq=q.trim().toLowerCase();
  const resultsDiv=document.getElementById('itemSearchResults');
  const dailyCard=document.getElementById('dailyCard');

  // امسح الـ summary السابق
  resultsDiv.style.display='none';
  resultsDiv.innerHTML='';
  dailyCard.style.display='';

  if(!lq){
    // إظهار كل الأعمدة وكل الصفوف
    document.querySelectorAll('#dailyHead th, #dailyBody td').forEach(el=>el.style.display='');
    document.querySelectorAll('#dailyBody .patient-row').forEach(r=>r.classList.remove('hidden-row'));
    return;
  }

  // الـ header cells
  const headRow=document.querySelector('#dailyHead tr');
  if(!headRow)return;
  const headers=Array.from(headRow.cells);

  // حدد إيه الـ column indexes اللي هتتخفى وهتتظهر
  // أول 3 أعمدة: #، الاسم، الرقم القومي — دايماً ظاهرة
  // آخر عمود: تعديل — دايماً ظاهر
  const fixedCols=new Set([0,1,2,3,4,5,headers.length-1]); // 4 و5 = رقم/تاريخ القرار
  const matchCols=new Set(); // indexes للأصناف المطابقة

  headers.forEach((th,i)=>{
    if(fixedCols.has(i))return;
    if(th.textContent.trim().toLowerCase().includes(lq)) matchCols.add(i);
  });

  // لو مفيش عمود مطابق
  if(!matchCols.size){
    // خفي كل صفوف المرضى
    document.querySelectorAll('#dailyBody .patient-row').forEach(r=>r.classList.add('hidden-row'));
    // أظهر summary فاضي
    resultsDiv.style.display='block';
    resultsDiv.innerHTML=`<div style="padding:8px 14px;background:#FFF0F0;border-radius:8px;border:1px solid var(--crimson);font-size:13px;color:var(--crimson);">💊 لا يوجد صنف يطابق "<strong>${q}</strong>" في هذه اليومية</div>`;
    return;
  }

  // أظهر/أخفي أعمدة الـ header
  headers.forEach((th,i)=>{
    th.style.display=(fixedCols.has(i)||matchCols.has(i))?'':'none';
  });

  // أظهر/أخفي خلايا كل صف، واحسب الإجمالي
  let matchedPatients=0;
  const colTotals={};
  matchCols.forEach(i=>{colTotals[i]=0;});

  document.querySelectorAll('#dailyBody tr').forEach(tr=>{
    if(tr.classList.contains('total-row')){
      // صف الإجمالي — اخفي/ظهر نفس الأعمدة
      Array.from(tr.cells).forEach((td,i)=>{
        td.style.display=(fixedCols.has(i)||matchCols.has(i))?'':'none';
      });
      return;
    }
    if(!tr.classList.contains('patient-row'))return;

    const cells=Array.from(tr.cells);
    // هل المريض ده أخد أي صنف مطابق؟
    let hasMatch=false;
    matchCols.forEach(i=>{
      const cell=cells[i];
      if(!cell)return;
      const badge=cell.querySelector('.qty-badge');
      const qty=badge&&!badge.classList.contains('zero')?parseInt(badge.textContent)||0:0;
      if(qty>0){hasMatch=true;colTotals[i]=(colTotals[i]||0)+qty;}
    });

    if(hasMatch){
      tr.classList.remove('hidden-row');
      matchedPatients++;
      cells.forEach((td,i)=>{
        td.style.display=(fixedCols.has(i)||matchCols.has(i))?'':'none';
      });
    } else {
      tr.classList.add('hidden-row');
    }
  });

  // summary bar
  const itemSummary=[];
  matchCols.forEach(i=>{
    const name=headers[i]?headers[i].textContent.trim():'';
    itemSummary.push(`<span style="background:var(--teal);color:#fff;padding:3px 14px;border-radius:20px;font-size:13px;font-weight:700;margin-left:6px;">${name}: <strong>${colTotals[i]||0}</strong></span>`);
  });

  resultsDiv.style.display='block';
  resultsDiv.innerHTML=`<div style="padding:8px 14px;background:var(--sage3);border-radius:8px;border:1px solid var(--sage2);font-size:13px;display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
    <span style="color:var(--text2);">💊 <strong>${matchedPatients}</strong> مريض صرفوا:</span> ${itemSummary.join('')}
  </div>`;
}
function getItems(data){const a=[];data.forEach(r=>Object.keys(r.items).forEach(n=>{if(!a.includes(n))a.push(n);}));return a;}

// ═══════════════════════════════════════════════════════════════
// ══ EDIT PATIENT IN DAILY ═════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let editCtx={day:'',idx:-1,mode:'daily'};let editItems=[];

function openEditPatient(day,idx){
  editCtx={day,idx};
  const row=S.daily[day][idx];
  editItems=Object.entries(row.items).map(([name,qty])=>({name,qty}));
  document.getElementById('editPatientName').value=row.patientName;
  document.getElementById('editPatientId').value=row.patientId||'';
  document.getElementById('editDecisionNo').value=row.decisionNo||'';
  document.getElementById('editDecisionDate').value=row.decisionDate||'';
  document.getElementById('editNewItem').value='';document.getElementById('editNewQty').value='';selEditItem='';
  renderEditTbl();document.getElementById('editPatientModal').classList.add('open');
}
function renderEditTbl(){
  document.getElementById('editItemsBody').innerHTML=editItems.length
    ?editItems.map((it,i)=>`<tr><td style="text-align:center;color:var(--text3);font-weight:700;">${i+1}</td><td>${it.name}</td><td style="text-align:center;"><input class="inline-qty" type="number" min="0" value="${it.qty}" onchange="editItems[${i}].qty=parseFloat(this.value)||0"></td><td style="text-align:center;"><button class="btn btn-sm btn-danger" onclick="rmEditItem(${i})">✕</button></td></tr>`).join('')
    :'<tr><td colspan="4" style="text-align:center;color:var(--text3);padding:12px;">لا توجد أصناف</td></tr>';
}
function rmEditItem(i){editItems.splice(i,1);renderEditTbl();}
function addEditItem(){
  const name=(selEditItem||document.getElementById('editNewItem').value).trim();
  const qty=parseFloat(document.getElementById('editNewQty').value);
  if(!name){toast('أدخل اسم الصنف','error');return;}
  const matchedEditItem=S.items.find(i=>i.name===name);
  if(!matchedEditItem){toast('هذا الصنف غير موجود — اختر من قائمة الأصناف فقط','error');document.getElementById('editNewItem').focus();return;}
  if((matchedEditItem.stock||0)<=0){toast('نفد رصيد هذا الصنف — غير متاح للصرف','error');document.getElementById('editNewItem').value='';selEditItem='';document.getElementById('editNewItem').focus();return;}
  if(!qty||qty<=0){toast('أدخل كمية صحيحة','error');return;}
  const ex=editItems.findIndex(i=>i.name===name);
  if(ex>=0)editItems[ex].qty+=qty;else editItems.push({name,qty});
  document.getElementById('editNewItem').value='';document.getElementById('editNewQty').value='';selEditItem='';
  renderEditTbl();
}
function savePatientEdit(){
  const name=document.getElementById('editPatientName').value.trim();
  if(!name){toast('اسم المريض مطلوب','error');return;}
  if(!editItems.length){toast('أضف صنفاً واحداً على الأقل','error');return;}
  const obj={};editItems.forEach(i=>{if(i.qty>0)obj[i.name]=i.qty;});
  const decNoE=document.getElementById('editDecisionNo').value.trim();
  const decDateE=normDecisionDate(document.getElementById('editDecisionDate').value);
  if(decDateE===null){toast('تاريخ القرار لازم يكون بصيغة mm/yy — مثال: 03/26','error');document.getElementById('editDecisionDate').focus();return;}
  if(decNoE){
    const pidE=document.getElementById('editPatientId').value.trim();
    const prec=S.patients.find(p=>pidE?p.id===pidE:p.name===name);
    if(prec)registerPatientDecision(prec,decNoE,decDateE,false); // إضافة للقرارات المسجلة من غير ما نلغي القديم
  }
  const decExtra={};
  if(decNoE)decExtra.decisionNo=decNoE;
  if(decDateE)decExtra.decisionDate=decDateE;

  if(editCtx.mode==='archive'){
    const archivedOld=S.archive[editCtx.day][editCtx.idx];
    if(!validateStockAvailability(obj,archivedOld.items||{}))return;
    applyArchiveConsumptionDelta(editCtx.day,archivedOld.items||{},obj);
    S.archive[editCtx.day][editCtx.idx]={patientName:name,patientId:document.getElementById('editPatientId').value.trim(),items:obj,...decExtra};
    save();viewArchDay(editCtx.day);closeModal('editPatientModal');
    document.querySelector('#editPatientModal .modal-title').textContent='✏️ تعديل بيانات المريض في اليومية';
    toast('تم حفظ التعديلات في الأرشيف ✓','success');return;
  }
  if(editCtx.mode==='archive-add'){
    if(!validateStockAvailability(obj))return;
    if(!S.archive[editCtx.day])S.archive[editCtx.day]=[];
    applyArchiveConsumptionDelta(editCtx.day,{},obj);
    S.archive[editCtx.day].push({patientName:name,patientId:document.getElementById('editPatientId').value.trim(),items:obj,...decExtra});
    save();viewArchDay(editCtx.day);closeModal('editPatientModal');
    document.querySelector('#editPatientModal .modal-title').textContent='✏️ تعديل بيانات المريض في اليومية';
    toast('تم إضافة المريض للأرشيف ✓','success');return;
  }

  // Update inventory: revert old, apply new
  const oldRow=S.daily[editCtx.day][editCtx.idx];
  if(!validateStockAvailability(obj,oldRow.items||{}))return;
  updateInventoryOut(editCtx.day, oldRow.items, true); // revert
  updateInventoryOut(editCtx.day, obj);

  // ── إرجاع الرصيد والباتشات القديمة، ثم خصم الرصيد والباتشات الجديدة ──
  // (بدل ما رصيد الصنف يفضل زي ما هو غلط لحد ما تعمل "إعادة الحساب الشاملة")
  Object.entries(oldRow.items).forEach(([itemName,qty])=>{
    const it=S.items.find(i=>i.name===itemName);
    if(it){
      it.stock=(it.stock||0)+qty;
      if(oldRow.batchAllocations&&oldRow.batchAllocations[itemName])restoreBatchAllocations(it,oldRow.batchAllocations[itemName]);
    }
  });
  const newBatchAllocations={};
  const unmatchedEditItems=[];
  Object.entries(obj).forEach(([itemName,qty])=>{
    const it=S.items.find(i=>i.name===itemName);
    if(it){
      it.stock=Math.max(0,(it.stock||0)-qty);
      newBatchAllocations[itemName]=deductBatchesFIFO(it,qty);
    }else{
      unmatchedEditItems.push(itemName);
    }
  });

  S.daily[editCtx.day][editCtx.idx]={patientName:name,patientId:document.getElementById('editPatientId').value.trim(),items:obj,batchAllocations:newBatchAllocations,...decExtra};
  save();pushDailyDayToCloud(editCtx.day);renderDaily();updateStats();renderInventory();renderItemsGrid();closeModal('editPatientModal');toast('تم حفظ التعديلات ✓','success');
  if(unmatchedEditItems.length){
    toast('⚠️ تنبيه: الصنف "'+unmatchedEditItems.join('، ')+'" مش موجود في قائمة الأصناف الحالية — رصيده مش هيتنقص!','error');
  }
}
function deletePatientRow(){
  if(!confirm('حذف هذا المريض من اليومية نهائياً؟'))return;
  if(editCtx.mode==='archive'||editCtx.mode==='archive-add'){
    if(editCtx.mode==='archive'&&editCtx.idx>=0){
      const archivedRow=S.archive[editCtx.day][editCtx.idx];
      applyArchiveConsumptionDelta(editCtx.day,archivedRow.items||{},{});
      S.archive[editCtx.day].splice(editCtx.idx,1);
      if(!S.archive[editCtx.day].length)delete S.archive[editCtx.day];
    }
    save();
    document.querySelector('#editPatientModal .modal-title').textContent='✏️ تعديل بيانات المريض في اليومية';
    closeModal('editPatientModal');
    if(S.archive[editCtx.day])viewArchDay(editCtx.day); else showPage('archive');
    toast('تم الحذف من الأرشيف','success');return;
  }
  const row=S.daily[editCtx.day][editCtx.idx];
  // Restore stock + الباتشات اللي كانت اتخصمت منها وقت الصرف
  Object.entries(row.items).forEach(([itemName,qty])=>{
    const it=S.items.find(i=>i.name===itemName);
    if(it){
      it.stock=(it.stock||0)+qty;
      if(row.batchAllocations&&row.batchAllocations[itemName])restoreBatchAllocations(it,row.batchAllocations[itemName]);
    }
  });
  updateInventoryOut(editCtx.day, row.items, true);
  S.daily[editCtx.day].splice(editCtx.idx,1);
  if(!S.daily[editCtx.day].length)delete S.daily[editCtx.day];
  save();pushDailyDayToCloud(editCtx.day);renderDaily();updateStats();renderInventory();renderItemsGrid();closeModal('editPatientModal');toast('تم حذف المريض واسترجاع الكميات للمخزون','success');
}

// Helper to revert inventory
function updateInventoryOutRevert(dateStr, itemsObj){
  const mk=getMonthKey(dateStr);
  if(!S.inventory[mk])return;
  const inv=S.inventory[mk];
  Object.entries(itemsObj).forEach(([name,qty])=>{
    const row=inv.items.find(x=>x.name===name);
    if(row){
      row.out=Math.max(0,row.out-qty);
      row.balance=row.opening+row.in-row.out;
    }
  });
}

// ═══════════════════════════════════════════════════════════════
// ══ STATS ═════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function updateStats(){
  const ad=S.activeDay||S.date;const data=S.daily[ad]||[];
  const ai=new Set();
  data.forEach(r=>Object.entries(r.items).forEach(([n])=>{ai.add(n);}));
  document.getElementById('stat-patients').textContent=data.length;
  document.getElementById('stat-items').textContent=ai.size;
  // عدد الفواتير (صفوف المرضى) في الشهر الحالي
  const curMonth=getMonthKey(S.date||new Date().toISOString().slice(0,10));
  let monthInvCount=0;
  Object.entries(S.daily).forEach(([day,rows])=>{
    if(getMonthKey(day)===curMonth)monthInvCount+=rows.length;
  });
  document.getElementById('stat-month-invoices').textContent=monthInvCount;
}

// ═══════════════════════════════════════════════════════════════
// ══ ARCHIVE ═══════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function archiveCurrentDay(){
  const day=S.activeDay||S.date;const data=S.daily[day];
  if(!data||!data.length){toast('لا توجد بيانات لأرشفتها','error');return;}
  S.archive[day]=JSON.parse(JSON.stringify(data));
  // حفظ snapshot الجرد وقت الأرشفة
  const mk=getMonthKey(day);
  const inv=S.inventory[mk];
  const allDaysSrcArch={...S.daily,...S.archive};
  const datesUpToNow=Object.keys(allDaysSrcArch).filter(d=>d.startsWith(mk)&&d<=day).sort();
  const dailyOutMap={};
  datesUpToNow.forEach(d=>{
    dailyOutMap[d]={};
    (allDaysSrcArch[d]||[]).forEach(p=>{
      Object.entries(p.items).forEach(([name,qty])=>{
        dailyOutMap[d][name]=(dailyOutMap[d][name]||0)+qty;
      });
    });
  });
  S.archiveInventory[day]={
    monthKey:mk,
    archivedAt:new Date().toISOString(),
    items:JSON.parse(JSON.stringify(inv?inv.items:[])),
    dates:datesUpToNow,
    dailyOutMap:JSON.parse(JSON.stringify(dailyOutMap))
  };
  save();renderArchive();toast(`✓ تم حفظ يومية ${fmtDate(day)} والجرد في الأرشيف`,'success');
}

let archViewDay='';
function renderArchive(){
  const sv=document.getElementById('archiveSearch').value;
  const days=Object.keys(S.archive).sort().reverse().filter(d=>!sv||d.includes(sv));
  const list=document.getElementById('archiveList');
  if(!days.length){list.innerHTML=`<div class="no-data"><div class="no-data-icon">🗄️</div><div>${sv?'لا توجد نتائج':'لا توجد يوميات محفوظة بعد'}</div></div>`;return;}
  list.innerHTML=days.map(d=>{
    const data=S.archive[d];const pc=data.length;
    const ai=getItems(data);const tot=data.reduce((s,r)=>s+Object.values(r.items).reduce((a,b)=>a+b,0),0);
    const hasInv=!!S.archiveInventory[d];
    const invBtn=hasInv?`<button class="btn btn-sm btn-navy" onclick="event.stopPropagation();viewArchInv('${d}')" title="عرض الجرد المؤرشف">📊 جرد</button>`:'';
    return `<div class="archive-card" onclick="viewArchDay('${d}')"><div><div class="archive-date">📅 ${fmtDate(d)} <span style="font-size:12px;color:var(--text3);font-weight:400;">(${d})</span></div><div class="archive-meta">${pc} مريض · ${ai.length} صنف · ${tot} وحدة${hasInv?' · <span style="color:var(--teal2);font-weight:700;">📊 جرد محفوظ</span>':''}</div></div><div class="archive-actions"><span class="archive-badge">${pc} مريض</span>${invBtn}<button class="btn btn-sm btn-excel" onclick="event.stopPropagation();exportArchDayXL('${d}')">Excel ⬇</button></div></div>`;
  }).join('');
}

function viewArchDay(day){
  archViewDay=day;const data=S.archive[day];
  document.getElementById('archViewPageTitle').textContent=`📅 يومية ${fmtDate(day)}`;
  const ai=getItems(data);
  document.getElementById('archViewPageHead').innerHTML=`<tr><th class="num-col">#</th><th class="name-col">اسم المريض</th><th class="id-col">الرقم القومي</th><th class="dec-col">رقم القرار</th><th class="dec-col">تاريخ القرار</th>${ai.map(n=>`<th class="item-col">${n}</th>`).join('')}<th class="edit-col">تعديل</th></tr>`;
  const totals={};ai.forEach(n=>totals[n]=0);
  document.getElementById('archViewPageBody').innerHTML=data.map((row,i)=>{
    ai.forEach(n=>{totals[n]+=(row.items[n]||0);});
    return `<tr class="patient-row"><td>${i+1}</td><td class="name-cell">${row.patientName}</td><td>${row.patientId||'—'}</td><td class="dec-col">${escHtml(row.decisionNo)||'—'}</td><td class="dec-col">${escHtml(row.decisionDate)||'—'}</td>${ai.map(n=>{const q=row.items[n]||0;return`<td>${q?`<span class="qty-badge">${q}</span>`:'<span class="qty-badge zero">—</span>'}</td>`;}).join('')}<td class="edit-col"><div style="display:flex;gap:4px;justify-content:center;"><button class="btn btn-sm btn-warn" onclick="openArchEdit(${i})" title="تعديل">✏ تعديل</button><button class="btn btn-sm btn-outline" onclick="printPatientReceiptA4('${day}',${i},true)" title="طباعة إيصال المريض">🖨 فاتورة</button></div></td></tr>`;
  }).join('')+`<tr class="total-row"><td>—</td><td class="name-cell" style="font-weight:700;">الإجمالي</td><td></td><td class="dec-col"></td><td class="dec-col"></td>${ai.map(n=>`<td><strong>${totals[n]}</strong></td>`).join('')}<td></td></tr>`;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('page-archive-view').classList.add('active');
  document.getElementById('nav-archive').classList.add('active');
}
function deleteArchiveDay(){if(!confirm(`حذف يومية ${fmtDate(archViewDay)} من الأرشيف؟`))return;delete S.archive[archViewDay];delete S.archiveInventory[archViewDay];save();renderArchive();closeModal('archiveViewModal');toast('تم الحذف من الأرشيف','success');}
function deleteArchiveDayPage(){if(!confirm(`حذف يومية ${fmtDate(archViewDay)} من الأرشيف؟`))return;delete S.archive[archViewDay];delete S.archiveInventory[archViewDay];save();renderArchive();showPage('archive');toast('تم الحذف من الأرشيف','success');}
function exportArchiveToExcel(){exportDayXL(archViewDay,S.archive[archViewDay]);}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT ARCHIVED DAY — A4 موحّد ═════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function printArchiveDayA4(){
  const day=archViewDay;
  const data=S.archive[day]||[];
  if(!data.length){toast('لا توجد بيانات للطباعة','error');return;}

  const allItems=getItems(data);
  const totals={};
  allItems.forEach(n=>totals[n]=0);
  data.forEach(row=>{allItems.forEach(n=>{totals[n]+=(row.items[n]||0);});});

  const ROWS_PER_PAGE=22;
  const pages=[];
  for(let i=0;i<data.length;i+=ROWS_PER_PAGE){pages.push(data.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(row,i){
      let tr='<tr>';
      tr+='<td>'+(pageIdx*ROWS_PER_PAGE+i+1)+'</td>';
      tr+='<td class="a4-name-cell">'+row.patientName+'</td>';
      tr+='<td>'+(row.patientId||'\u2014')+'</td>';
      allItems.forEach(function(n){
        const q=row.items[n]||0;
        tr+='<td>'+(q?q:'\u2014')+'</td>';
      });
      tr+='</tr>';
      return tr;
    }).join('');
    let totalRowHtml='';
    if(isLastPage){
      totalRowHtml='<tr class="a4-total-row"><td colspan="2">الإجمالي</td><td></td>';
      allItems.forEach(function(n){totalRowHtml+='<td>'+totals[n]+'</td>';});
      totalRowHtml+='</tr>';
    }
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page" style="width:auto;min-width:210mm;">';
    page+='<div class="a4-header">';
    page+='<div><h1>📅 يومية مؤرشفة — '+fmtDate(day)+'</h1>';
    page+='<div class="a4-sub">نظام صرف الأدوية | تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<table class="a4-table"><thead><tr>';
    page+='<th style="width:24px;">#</th>';
    page+='<th class="a4-name-col">اسم المريض</th>';
    page+='<th>الرقم القومي</th>';
    allItems.forEach(function(n){page+='<th>'+n+'</th>';});
    page+='</tr></thead><tbody>'+rowsHtml+totalRowHtml+'</tbody></table>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد المرضى: '+data.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html);
}
function exportArchDayXL(day){exportDayXL(day,S.archive[day]);}

function openArchEdit(idx){
  editCtx={day:archViewDay,idx,mode:'archive'};
  const row=S.archive[archViewDay][idx];
  editItems=Object.entries(row.items).map(([name,qty])=>({name,qty}));
  document.getElementById('editPatientName').value=row.patientName;
  document.getElementById('editPatientId').value=row.patientId||'';
  document.getElementById('editDecisionNo').value=row.decisionNo||'';
  document.getElementById('editDecisionDate').value=row.decisionDate||'';
  document.getElementById('editNewItem').value='';document.getElementById('editNewQty').value='';selEditItem='';
  document.querySelector('#editPatientModal .modal-title').textContent='✏️ تعديل مريض في الأرشيف';
  renderEditTbl();document.getElementById('editPatientModal').classList.add('open');
}

function openArchAddPatient(){
  editCtx={day:archViewDay,idx:-1,mode:'archive-add'};
  editItems=[];
  document.getElementById('editPatientName').value='';
  document.getElementById('editPatientId').value='';
  document.getElementById('editDecisionNo').value='';
  document.getElementById('editDecisionDate').value='';
  document.getElementById('editNewItem').value='';document.getElementById('editNewQty').value='';selEditItem='';
  document.querySelector('#editPatientModal .modal-title').textContent='➕ إضافة مريض جديد للأرشيف';
  renderEditTbl();document.getElementById('editPatientModal').classList.add('open');
}


// ═══════════════════════════════════════════════════════════════
// ══ ARCHIVE INVENTORY VIEW ════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function viewArchInv(day){
  const snap=S.archiveInventory[day];
  if(!snap){toast('لا يوجد جرد محفوظ لهذا اليوم','error');return;}
  const {items,dates,dailyOutMap,monthKey,archivedAt}=snap;
  const sorted=[...items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));

  // header
  const dateCols=dates.map(d=>'<th class="inv-day-col" title="'+d+'">'+d.slice(5)+'</th>').join('');
  document.getElementById('archInvHead').innerHTML='<tr><th>#</th><th class="name-col">اسم الصنف</th><th>رصيد أول المدة</th><th>الوارد</th>'+dateCols+'<th>إجمالي المنصرف</th><th>الرصيد الحالي</th></tr>';

  // rows
  let totalIn=0,totalOut=0,totalBal=0;
  const rowsHtml=sorted.map((r,i)=>{
    totalIn+=r.in;totalOut+=r.out;totalBal+=r.balance;
    const cells=dates.map(d=>{
      const q=(dailyOutMap[d]&&dailyOutMap[d][r.name])||0;
      return q>0?'<td class="day-out-cell">'+q+'</td>':'<td class="day-out-cell zero">—</td>';
    }).join('');
    return '<tr><td>'+(i+1)+'</td><td class="name-cell">'+r.name+'</td><td class="qty-cell">'+r.opening+'</td><td class="qty-cell">'+r.in+'</td>'+cells+'<td class="out-cell">'+r.out+'</td><td class="bal-cell">'+r.balance+'</td></tr>';
  }).join('');
  const totalCells=dates.map(d=>{
    const tot=Object.values(dailyOutMap[d]||{}).reduce((s,v)=>s+v,0);
    return '<td><strong>'+(tot||'—')+'</strong></td>';
  }).join('');
  document.getElementById('archInvBody').innerHTML=rowsHtml+'<tr class="total-row"><td>—</td><td class="name-cell">الإجمالي</td><td>'+sorted.reduce((s,r)=>s+(r.opening||0),0)+'</td><td>'+totalIn+'</td>'+totalCells+'<td>'+totalOut+'</td><td>'+totalBal+'</td></tr>';

  const at=archivedAt?new Date(archivedAt).toLocaleString('ar-EG'):'';
  document.getElementById('archInvTitle').textContent='📊 جرد يومية '+fmtDate(day);
  document.getElementById('archInvMeta').textContent='تاريخ الأرشفة: '+at+' | الشهر: '+monthKey;
  document.getElementById('archInvModal').classList.add('open');

  // store for export
  archInvDay=day;
}

let archInvDay='';

function exportArchInvToExcel(){
  const snap=S.archiveInventory[archInvDay];
  if(!snap){toast('لا يوجد جرد للتصدير','error');return;}
  const {items,dates,dailyOutMap,monthKey,archivedAt}=snap;
  const sorted=[...items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));

  const wb=XLSX.utils.book_new();

  // ── helpers ──
  function CE(r,c){return XLSX.utils.encode_cell({r,c});}
  function sc(r,c,s){const a=CE(r,c);if(!ws[a])ws[a]={t:'s',v:''};ws[a].s=s;}
  function sn(r,c,v,s){const a=CE(r,c);ws[a]={t:'n',v};ws[a].s=s;}

  // ── column layout ──
  // #=0 | اسم الصنف=1 | رصيد أول المدة=2 | الوارد=3 | [dates...]=4..4+D-1 | إجمالي المنصرف=4+D | الرصيد الحالي=4+D+1
  const D=dates.length;
  const COL_OPEN=2, COL_IN=3, COL_DAYS_START=4, COL_DAYS_END=3+D, COL_OUT=4+D, COL_BAL=5+D;
  const totalCols=COL_BAL; // last col index

  // ── border definitions ──
  const bThin={top:{style:'thin',color:{rgb:'C5D9E8'}},bottom:{style:'thin',color:{rgb:'C5D9E8'}},left:{style:'thin',color:{rgb:'C5D9E8'}},right:{style:'thin',color:{rgb:'C5D9E8'}}};
  const bMedNav={top:{style:'medium',color:{rgb:'0B1929'}},bottom:{style:'medium',color:{rgb:'0B1929'}},left:{style:'thin',color:{rgb:'3D5269'}},right:{style:'thin',color:{rgb:'3D5269'}}};
  const bGold={top:{style:'medium',color:{rgb:'C9A84C'}},bottom:{style:'double',color:{rgb:'C9A84C'}},left:{style:'thin',color:{rgb:'C9A84C'}},right:{style:'thin',color:{rgb:'C9A84C'}}};
  const bSage={top:{style:'thin',color:{rgb:'1A7A4A'}},bottom:{style:'thin',color:{rgb:'1A7A4A'}},left:{style:'thin',color:{rgb:'1A7A4A'}},right:{style:'thin',color:{rgb:'1A7A4A'}}};
  const bCrim={top:{style:'thin',color:{rgb:'B5302A'}},bottom:{style:'thin',color:{rgb:'B5302A'}},left:{style:'thin',color:{rgb:'B5302A'}},right:{style:'thin',color:{rgb:'B5302A'}}};

  // ── cell style factories ──
  const center2={horizontal:'center',vertical:'center',readingOrder:2,wrapText:true};
  const right2 ={horizontal:'right', vertical:'center',readingOrder:2};

  const S_TITLE={font:{bold:true,sz:22,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0B1929'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2},border:{bottom:{style:'thick',color:{rgb:'C9A84C'}}}};
  const S_SUB  ={font:{sz:11,color:{rgb:'0B1929'},name:'Calibri'},fill:{fgColor:{rgb:'D9EAF5'}},alignment:{...center2},border:bThin};
  const S_SUBR ={...S_SUB,alignment:{...right2}};
  const S_SUBL ={...S_SUB,alignment:{horizontal:'left',vertical:'center',readingOrder:2}};
  const S_SUBBD={...S_SUB,font:{...S_SUB.font,bold:true,sz:12}};

  // Header styles per section
  const S_HDR_NUM ={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0B1929'}},alignment:{...center2},border:bMedNav};
  const S_HDR_NAME={...S_HDR_NUM,alignment:{...right2}};
  const S_HDR_OPEN={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0E6E8C'}},alignment:{...center2},border:bMedNav};
  const S_HDR_IN  ={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'1A7A4A'}},alignment:{...center2},border:bMedNav};
  const S_HDR_DAY ={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'6C3483'}},alignment:{...center2,textRotation:90},border:bMedNav};
  const S_HDR_OUT ={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'B5302A'}},alignment:{...center2},border:bMedNav};
  const S_HDR_BAL ={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'155724'}},alignment:{...center2},border:bMedNav};

  // Data row styles
  function rowBg(even){return even?{rgb:'FFFFFF'}:{rgb:'EAF4FB'};}
  function S_NUM(even) {return{font:{sz:10,color:{rgb:'000000'},name:'Calibri',italic:true},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_NAME(even){return{font:{sz:11,bold:true,color:{rgb:'0B1929'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...right2},border:bThin};}
  function S_OPEN_D(even){return{font:{sz:11,bold:true,color:{rgb:'0E6E8C'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_IN_D(even)  {return{font:{sz:11,bold:true,color:{rgb:'1A7A4A'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_DAY_D(even,hasVal){
    const fc=hasVal?{rgb:'FDEEEE'}:rowBg(even);
    return{font:{sz:11,bold:hasVal,color:{rgb:hasVal?'B5302A':'7A92A8'},name:'Calibri'},fill:{fgColor:fc},alignment:{...center2},border:hasVal?bCrim:bThin};
  }
  function S_OUT_D(even){return{font:{sz:11,bold:true,color:{rgb:'B5302A'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bCrim};}
  function S_BAL_D(even){return{font:{sz:12,bold:true,color:{rgb:'155724'},name:'Calibri'},fill:{fgColor:even?{rgb:'D4F5E5'}:{rgb:'C2EDDC'}},alignment:{...center2},border:bSage};}

  const S_TOT_LBL={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{...right2},border:bGold};
  const S_TOT_NUM={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{...center2},border:bGold};
  const S_TOT_BAL={font:{bold:true,sz:13,color:{rgb:'155724'},name:'Calibri'},fill:{fgColor:{rgb:'A9DFBF'}},alignment:{...center2},border:bGold};

  // ── calculate totals ──
  let tOpen=0,tIn=0,tOut=0,tBal=0;
  sorted.forEach(r=>{tOpen+=(r.opening||0);tIn+=r.in;tOut+=r.out;tBal+=r.balance;});
  const tDays=dates.map(d=>Object.values(dailyOutMap[d]||{}).reduce((s,v)=>s+v,0));
  const atStr=archivedAt?new Date(archivedAt).toLocaleString('ar-EG'):'';

  // ── build AOA rows ──
  const HEADER_ROW=4; const DATA_START=5;
  const rows=[];

  // Row 0: Title
  rows.push(['الجرد الشهري المؤرشف',...Array(totalCols).fill('')]);
  // Row 1: month + archive date
  rows.push(['📅 الشهر: '+monthKey,...Array(totalCols-1).fill(''),'تاريخ الأرشفة: '+atStr]);
  // Row 2: stats
  rows.push(['📦 عدد الأصناف: '+sorted.length,...Array(totalCols-1).fill(''),'اليوميات المشمولة: '+D+' يوم']);
  // Row 3: separator
  rows.push(Array(totalCols+1).fill(''));
  // Row 4: header
  rows.push(['م','اسم الصنف','رصيد أول المدة','الوارد',...dates.map(d=>d.slice(5)),'إجمالي المنصرف','الرصيد الحالي']);
  // Rows 5+: data
  sorted.forEach((r,i)=>{
    const dayCells=dates.map(d=>(dailyOutMap[d]&&dailyOutMap[d][r.name])||0);
    rows.push([i+1,r.name,r.opening,r.in,...dayCells,r.out,r.balance]);
  });
  // Total row
  rows.push(['الإجمالي','','',tIn,...tDays,tOut,tBal]);

  const totRow=DATA_START+sorted.length;
  const ws=XLSX.utils.aoa_to_sheet(rows);

  // ── column widths ──
  ws['!cols']=[{wch:5},{wch:35},{wch:15},{wch:12},...dates.map(()=>({wch:8})),{wch:15},{wch:14}];
  // ── row heights ──
  ws['!rows']=[{hpt:46},{hpt:22},{hpt:22},{hpt:8},{hpt:55},...sorted.map(()=>({hpt:22})),{hpt:28}];

  // ── merges ──
  ws['!merges']=[
    {s:{r:0,c:0},e:{r:0,c:totalCols}},
    {s:{r:1,c:0},e:{r:1,c:totalCols-1}},
    {s:{r:2,c:0},e:{r:2,c:totalCols-1}},
    {s:{r:3,c:0},e:{r:3,c:totalCols}},
    {s:{r:totRow,c:0},e:{r:totRow,c:2}},
  ];

  // ── apply styles: title rows ──
  for(let c=0;c<=totalCols;c++) sc(0,c,S_TITLE);
  for(let c=0;c<=totalCols;c++){sc(1,c,S_SUB);sc(2,c,S_SUB);}
  sc(1,0,S_SUBR); sc(2,0,S_SUBR);
  sc(1,totalCols,S_SUBL); sc(2,totalCols,S_SUBL);
  for(let c=0;c<=totalCols;c++) sc(3,c,{fill:{fgColor:{rgb:'0B1929'}},border:{}});

  // ── header row styles ──
  sc(HEADER_ROW,0,S_HDR_NUM);
  sc(HEADER_ROW,1,S_HDR_NAME);
  sc(HEADER_ROW,COL_OPEN,S_HDR_OPEN);
  sc(HEADER_ROW,COL_IN,S_HDR_IN);
  for(let c=COL_DAYS_START;c<=COL_DAYS_END;c++) sc(HEADER_ROW,c,S_HDR_DAY);
  sc(HEADER_ROW,COL_OUT,S_HDR_OUT);
  sc(HEADER_ROW,COL_BAL,S_HDR_BAL);

  // ── data row styles ──
  sorted.forEach((_,i)=>{
    const r=DATA_START+i; const even=i%2===0;
    const row=rows[r];
    sc(r,0,S_NUM(even));
    sc(r,1,S_NAME(even));
    sc(r,COL_OPEN,S_OPEN_D(even));
    sc(r,COL_IN,S_IN_D(even));
    for(let ci=0;ci<D;ci++){
      const val=row[4+ci];
      sc(r,COL_DAYS_START+ci,S_DAY_D(even,val&&val>0));
    }
    sc(r,COL_OUT,S_OUT_D(even));
    sc(r,COL_BAL,S_BAL_D(even));
  });

  // ── total row styles ──
  sc(totRow,0,S_TOT_LBL);
  sc(totRow,1,S_TOT_LBL);
  sc(totRow,2,S_TOT_LBL);
  sc(totRow,COL_IN,S_TOT_NUM);
  for(let c=COL_DAYS_START;c<=COL_DAYS_END;c++) sc(totRow,c,S_TOT_NUM);
  sc(totRow,COL_OUT,S_TOT_NUM);
  sc(totRow,COL_BAL,S_TOT_BAL);

  // ── fix merged cells fill ──
  [[0,0],[1,0],[2,0],[3,0]].forEach(([rr,cc])=>{
    const a=CE(rr,cc);if(ws[a]){}
    for(let c=1;c<=totalCols;c++){const aa=CE(rr,c);if(!ws[aa])ws[aa]={t:'s',v:'',s:rr===0?S_TITLE:rr===3?{fill:{fgColor:{rgb:'0B1929'}}}:S_SUB};}
  });

  // ── autofilter on header row ──
  ws['!autofilter']={ref:'A'+( HEADER_ROW+1)+':'+CE(HEADER_ROW,totalCols)};
  ws['!views']=[{rightToLeft:true,showGridLines:false}];
  ws['!ref']='A1:'+CE(totRow,totalCols);
  ws['!pageSetup']={paperSize:8,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalDpi:300,verticalDpi:300};
  ws['!margins']={left:.4,right:.4,top:.7,bottom:.7,header:.3,footer:.3};
  ws['!headerFooter']={
    oddHeader:'&C&"Calibri,Bold"&14الجرد الشهري المؤرشف   |   &"Calibri,Regular"&12'+monthKey,
    oddFooter:'&R&"Calibri"&8إجمالي الأصناف: '+sorted.length+'   |   إجمالي الرصيد: '+tBal+'&C&"Calibri"&8صفحة &P من &N&L&8تاريخ الطباعة: &D'
  };
  ws['!printOptions']={gridLines:false,headings:false};

  XLSX.utils.book_append_sheet(wb,ws,('جرد '+monthKey).substring(0,31));

  const wbo=XLSX.write(wb,{bookType:'xlsx',type:'binary',cellStyles:true});
  const buf=new ArrayBuffer(wbo.length);const view=new Uint8Array(buf);
  for(let i=0;i<wbo.length;i++)view[i]=wbo.charCodeAt(i)&0xFF;
  const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='جرد_مؤرشف_'+archInvDay+'.xlsx';a.click();
  toast('✓ تم تصدير الجرد المؤرشف بتنسيق كامل','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ EXCEL EXPORT (A4 Landscape) ═══════════════════════════════
// ═══════════════════════════════════════════════════════════════
function exportToExcel(){
  const day=S.activeDay||S.date;const data=S.daily[day];
  if(!data||!data.length){toast('لا توجد بيانات للتصدير','error');return;}
  exportDayXL(day,data);
}

function exportDayXL(day,data){
  const wb=XLSX.utils.book_new();
  const ai=getItems(data);
  const nc=ai.length+2;

  function CE(r,c){return XLSX.utils.encode_cell({r,c});}
  function sc(r,c,s){const a=CE(r,c);if(!ws[a])ws[a]={t:'s',v:''};ws[a].s=s;}

  const bdrThin ={top:{style:'thin',color:{rgb:'BDD7EE'}},bottom:{style:'thin',color:{rgb:'BDD7EE'}},left:{style:'thin',color:{rgb:'BDD7EE'}},right:{style:'thin',color:{rgb:'BDD7EE'}}};
  const bdrTot  ={top:{style:'medium',color:{rgb:'C9A84C'}},bottom:{style:'double',color:{rgb:'C9A84C'}},left:{style:'thin',color:{rgb:'C9A84C'}},right:{style:'thin',color:{rgb:'C9A84C'}}};
  const bdrHdr  ={top:{style:'medium',color:{rgb:'1A6E8C'}},bottom:{style:'medium',color:{rgb:'C9A84C'}},left:{style:'thin',color:{rgb:'AACBDA'}},right:{style:'thin',color:{rgb:'AACBDA'}}};

  const titleS ={font:{bold:true,sz:20,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'0B3A5C'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2},border:{bottom:{style:'thick',color:{rgb:'C9A84C'}}}};
  const subS   ={font:{bold:true,sz:11,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'DEEAF1'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2}};
  const subRtS ={...subS,alignment:{...subS.alignment,horizontal:'right'}};
  const subLtS ={...subS,alignment:{...subS.alignment,horizontal:'left'}};
  const hdrC   ={font:{bold:true,sz:11,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'1A6E8C'}},alignment:{horizontal:'center',vertical:'center',wrapText:true,readingOrder:2},border:bdrHdr};
  const hdrR   ={...hdrC,alignment:{...hdrC.alignment,horizontal:'right'}};
  const totLbl ={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2},border:bdrTot};
  const totNum ={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{horizontal:'center',vertical:'center'},border:bdrTot};
  const rowEven={font:{sz:11,name:'Calibri',color:{rgb:'000000'}},fill:{fgColor:{rgb:'FFFFFF'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2},border:bdrThin};
  const rowOdd ={...rowEven,fill:{fgColor:{rgb:'EBF4FA'}}};
  const rowName=(even)=>({...even?rowEven:rowOdd,font:{...rowEven.font,bold:true},alignment:{...rowEven.alignment,horizontal:'right'}});
  const rowNum =(even)=>({...even?rowEven:rowOdd,font:{sz:10,name:'Calibri',color:{rgb:'000000'},italic:true}});
  const rowZero=(even)=>({...even?rowEven:rowOdd,font:{sz:10,name:'Calibri',color:{rgb:'000000'}}});

  const totals={};ai.forEach(n=>totals[n]=0);
  const rows=[];
  rows.push(['يومية صرف الأدوية',...Array(nc).fill('')]);
  rows.push([`📅  ${fmtDate(day)}`,...Array(nc-1).fill(''),`👥 إجمالي المرضى: ${data.length}`]);
  rows.push([`💊 عدد الأصناف: ${ai.length}`,...Array(nc-1).fill(''),`📦 إجمالي الوحدات: —`]);
  rows.push(Array(nc+1).fill(''));
  rows.push(['م','اسم المريض','الرقم القومي',...ai]);
  data.forEach((row,i)=>{
    ai.forEach(n=>{totals[n]+=(row.items[n]||0);});
    rows.push([i+1, row.patientName, row.patientId||'—', ...ai.map(n=>row.items[n]||'')]);
  });
  rows.push(['الإجمالي','','',...ai.map(n=>totals[n])]);

  const totalUnitsReal=ai.reduce((s,n)=>s+totals[n],0);
  rows[2][nc]=`📦 إجمالي الوحدات: ${totalUnitsReal}`;

  const ws=XLSX.utils.aoa_to_sheet(rows);
  ws['!cols']=[{wch:5},{wch:32},{wch:18},...ai.map(n=>({wch:Math.max(n.length+2,12)}))];
  ws['!rows']=[{hpt:46},{hpt:22},{hpt:22},{hpt:6},{hpt:34},...data.map(()=>({hpt:22})),{hpt:28}];

  const dataStart=5, dataEnd=4+data.length, totRow=5+data.length;
  ws['!merges']=[
    {s:{r:0,c:0},e:{r:0,c:nc}},
    {s:{r:1,c:0},e:{r:1,c:nc-1}},
    {s:{r:2,c:0},e:{r:2,c:nc-1}},
    {s:{r:3,c:0},e:{r:3,c:nc}},
    {s:{r:totRow,c:0},e:{r:totRow,c:2}},
  ];

  for(let c=0;c<=nc;c++) sc(0,c,titleS);
  for(let c=0;c<=nc;c++){sc(1,c,subS);sc(2,c,subS);}
  sc(1,0,subRtS); sc(2,0,subRtS);
  sc(1,nc,subLtS); sc(2,nc,subLtS);
  for(let c=0;c<=nc;c++) sc(4,c,c===1?hdrR:hdrC);
  data.forEach((_,i)=>{
    const r=dataStart+i; const even=i%2===0;
    for(let c=0;c<=nc;c++){
      const v=rows[r][c];
      const s=c===0?rowNum(even):c===1?rowName(even):(!v||v==='—'?rowZero(even):(even?rowEven:rowOdd));
      const a=CE(r,c);
      if(ws[a])ws[a].s=s; else sc(r,c,s);
    }
  });
  for(let c=0;c<=nc;c++) sc(totRow,c,c<=2?totLbl:totNum);

  ws['!autofilter']={ref:`A5:${CE(4,nc)}`};
  ws['!views']=[{rightToLeft:true}];

  const lastRef=CE(totRow,nc);
  ws['!ref']=`A1:${lastRef}`;
  ws['!pageSetup']={
    paperSize:8,
    orientation:'landscape',
    fitToPage:true,
    fitToWidth:1,
    fitToHeight:0,
    horizontalDpi:300,
    verticalDpi:300
  };
  ws['!margins']={left:.4,right:.4,top:.7,bottom:.7,header:.3,footer:.3};
  ws['!headerFooter']={
    differentFirst:false,
    oddHeader:`&C&"Calibri,Bold"&14يومية صرف الأدوية   |   &"Calibri,Regular"&12${fmtDate(day)}`,
    oddFooter:`&R&"Calibri"&8إجمالي المرضى: ${data.length}   |   إجمالي الوحدات: ${totalUnitsReal}&C&"Calibri"&8صفحة &P من &N&L&8تاريخ الطباعة: &D`
  };
  ws['!printOptions']={gridLines:false,headings:false};

  XLSX.utils.book_append_sheet(wb,ws,`يومية ${day}`.substring(0,31));
  const wbo=XLSX.write(wb,{bookType:'xlsx',type:'binary',cellStyles:true});
  const buf=new ArrayBuffer(wbo.length);const view=new Uint8Array(buf);
  for(let i=0;i<wbo.length;i++)view[i]=wbo.charCodeAt(i)&0xFF;
  const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download=`يومية_${day}.xlsx`;a.click();
  toast('✓ تم تصدير ملف Excel','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ ITEMS CATALOGUE (with Stock) ══════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ══ ITEM CARD (كارت الصنف — الباتشات وتواريخ الانتهاء) ═══════════
// ═══════════════════════════════════════════════════════════════
let _itemCardId=null;
let _itemCardEditingIdx=null; // الفهرس (في الترتيب المعروض) بتاع التشغيلة اللي بتتعدل دلوقتي، لو فيه

function openItemCardModal(id){
  const it=S.items.find(i=>String(i.id)===String(id));
  if(!it)return;
  _itemCardId=id;
  _itemCardEditingIdx=null;
  document.getElementById('itemCardName').textContent=it.name;
  document.getElementById('itemCardCode').textContent=it.code?'كود الصنف: '+it.code:'';
  document.getElementById('itemCardUnit').textContent='الوحدة: '+it.unit+(it.note?' · '+it.note:'');
  renderItemCardBatches();
  document.getElementById('itemCardModal').classList.add('open');
}

function renderItemCardBatches(){
  const it=S.items.find(i=>String(i.id)===String(_itemCardId));
  if(!it)return;
  const batches=(it.batches||[]).filter(b=>(b.qty||0)>0).slice().sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999'));
  const body=document.getElementById('itemCardBatchBody');
  const noData=document.getElementById('itemCardNoBatches');
  const today=new Date().toISOString().split('T')[0];

  if(!batches.length){
    body.innerHTML='';
    noData.style.display='block';
  }else{
    noData.style.display='none';
    body.innerHTML=batches.map(function(b,i){
      if(i===_itemCardEditingIdx){
        return '<tr>'
          +'<td><input class="form-input" id="itemCardEditBatch" value="'+(b.batch||'').replace(/"/g,'&quot;')+'" placeholder="مثال: B2026-045" style="padding:5px 7px;font-size:12.5px;"></td>'
          +'<td><input class="form-input" id="itemCardEditExpiry" type="date" value="'+(b.expiry||'')+'" style="padding:5px 7px;font-size:12.5px;"></td>'
          +'<td><input class="form-input qty" id="itemCardEditQty" type="number" min="0.01" step="any" value="'+b.qty+'" style="padding:5px 7px;font-size:12.5px;"></td>'
          +'<td style="text-align:center;white-space:nowrap;"><button class="btn btn-sm btn-primary" onclick="saveItemBatchEdit('+i+')" title="حفظ">✓</button> <button class="btn btn-sm" style="background:var(--light);color:var(--text2)" onclick="cancelItemBatchEdit()" title="إلغاء">✕</button></td>'
          +'</tr>';
      }
      let expiryStyle='';
      if(b.expiry){
        if(b.expiry<today)expiryStyle='color:var(--crimson);font-weight:900;';
        else{
          const daysLeft=Math.round((new Date(b.expiry)-new Date(today))/(1000*60*60*24));
          if(daysLeft<=90)expiryStyle='color:#8a6d1a;font-weight:700;';
        }
      }
      return '<tr><td class="a4-name-cell">'+(b.batch||'—')+'</td><td style="'+expiryStyle+'">'+(b.expiry?fmtDate(b.expiry):'—')+'</td><td>'+b.qty+'</td>'
        +'<td style="text-align:center;white-space:nowrap;"><button class="btn btn-sm btn-warn" onclick="editItemBatchRow('+i+')" title="تعديل هذه التشغيلة">✏</button> <button class="btn btn-sm btn-danger" onclick="removeItemBatch('+i+')" title="حذف هذه التشغيلة">✕</button></td></tr>';
    }).join('');
  }
  document.getElementById('itemCardTotal').textContent=(it.stock||0)+' '+it.unit;
  const totalBatches=(it.batches||[]).reduce((s,b)=>s+(b.qty||0),0);
  const warnEl=document.getElementById('itemCardMismatchWarn');
  if(Math.abs(totalBatches-(it.stock||0))>0.001){
    warnEl.style.display='block';
    if(totalBatches>it.stock){
      warnEl.textContent=`⚠️ مجموع التشغيلات (${totalBatches}) أكبر من رصيد الصنف (${it.stock||0}) — استخدم "إعادة الحساب الشاملة" من صفحة الأصناف لتصحيحه`;
    }else{
      warnEl.textContent=`ℹ️ فيه ${(it.stock-totalBatches).toFixed(2)*1} ${it.unit} من الرصيد مش مسجّل على أي تشغيلة (غالباً وارد اتسجل من غير رقم باتش)`;
    }
  }else{
    warnEl.style.display='none';
  }
}

// حذف تشغيلة (باتش) بعينها من كارت الصنف — بينقص كميتها من إجمالي رصيد الصنف كمان
function removeItemBatch(sortedIdx){
  const it=S.items.find(i=>String(i.id)===String(_itemCardId));
  if(!it||!it.batches)return;
  const batches=it.batches.filter(b=>(b.qty||0)>0).slice().sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999'));
  const target=batches[sortedIdx];
  if(!target)return;
  if(!confirm('حذف تشغيلة "'+(target.batch||'بدون رقم')+'" (الكمية: '+target.qty+')؟\nملحوظة: ده هيشيل التشغيلة من التقسيم بس، ومش هيأثر على إجمالي رصيد الصنف.'))return;
  const realIdx=it.batches.indexOf(target);
  if(realIdx<0)return;
  it.batches.splice(realIdx,1);
  save();renderItemCardBatches();renderItemsGrid();
  toast('تم حذف التشغيلة','success');
}

// بدء تعديل تشغيلة (باتش) معينة — بيفتح حقول التعديل جوه الصف نفسه
function editItemBatchRow(sortedIdx){
  _itemCardEditingIdx=sortedIdx;
  renderItemCardBatches();
}

function cancelItemBatchEdit(){
  _itemCardEditingIdx=null;
  renderItemCardBatches();
}

// حفظ تعديل تشغيلة (باتش) — بيعدّل رقم الباتش وتاريخ الانتهاء والكمية بتاعتها بس (تقسيم داخلي للرصيد الحالي)، من غير ما يأثر على إجمالي رصيد الصنف
function saveItemBatchEdit(sortedIdx){
  const it=S.items.find(i=>String(i.id)===String(_itemCardId));
  if(!it||!it.batches)return;
  const batches=it.batches.filter(b=>(b.qty||0)>0).slice().sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999'));
  const target=batches[sortedIdx];
  if(!target)return;
  const realIdx=it.batches.indexOf(target);
  if(realIdx<0)return;

  const newBatch=document.getElementById('itemCardEditBatch').value.trim();
  const newExpiry=document.getElementById('itemCardEditExpiry').value;
  const newQty=parseFloat(document.getElementById('itemCardEditQty').value);
  if(!Number.isFinite(newQty)||newQty<=0){toast('أدخل كمية صحيحة','error');return;}
  const otherBatches=it.batches.reduce((sum,b,i)=>sum+(i===realIdx?0:(Number(b.qty)||0)),0);
  if(otherBatches+newQty>(Number(it.stock)||0)+0.000001){toast(`إجمالي التشغيلات لا يمكن أن يتجاوز رصيد الصنف (${it.stock||0})`,'error');return;}

  it.batches[realIdx]={batch:newBatch,expiry:newExpiry||'',qty:newQty};

  _itemCardEditingIdx=null;
  save();renderItemCardBatches();renderItemsGrid();
  toast('✓ تم تعديل التشغيلة','success');
}


function addItemBatchDirect(){
  const it=S.items.find(i=>String(i.id)===String(_itemCardId));
  if(!it)return;
  const batch=document.getElementById('itemCardNewBatch').value.trim();
  const qty=parseFloat(document.getElementById('itemCardNewQty').value);
  const expiry=document.getElementById('itemCardNewExpiry').value;

  if(!Number.isFinite(qty)||qty<=0){toast('أدخل كمية صحيحة','error');return;}

  if(!it.batches)it.batches=[];
  const currentBatchQty=it.batches.reduce((sum,b)=>sum+(Number(b.qty)||0),0);
  const matchingBatch=batch?it.batches.find(b=>(b.batch||'').trim().toLowerCase()===batch.toLowerCase()):null;
  const addedQty=qty;
  if(currentBatchQty+addedQty>(Number(it.stock)||0)+0.000001){toast(`لا يمكن تسجيل تشغيلات بأكثر من رصيد الصنف (${it.stock||0})`,'error');return;}
  if(batch){
    const existing=it.batches.find(b=>b.batch.trim().toLowerCase()===batch.toLowerCase());
    if(existing){
      existing.qty=(existing.qty||0)+qty;
      if(expiry)existing.expiry=expiry;
    }else{
      it.batches.push({batch:batch,expiry:expiry||'',qty:qty});
    }
  }else{
    it.batches.push({batch:'',expiry:expiry||'',qty:qty});
  }
  // ملاحظة: إضافة التشغيلة هنا بتسجّل بيانات الباتش بس (رقمه، تاريخ انتهاؤه، وكميته الخاصة به)
  // من غير ما تزوّد إجمالي رصيد الصنف — ده بيتغير بس من شاشة الوارد أو الصرف.

  save();
  document.getElementById('itemCardNewBatch').value='';
  document.getElementById('itemCardNewQty').value='';
  document.getElementById('itemCardNewExpiry').value='';
  renderItemCardBatches();
  renderItemsGrid();
  toast('✓ تم إضافة التشغيلة للصنف','success');
}

function renderItemsGrid(query=''){
  const grid=document.getElementById('itemsGrid');
  const f=query?S.items.filter(i=>i.name.includes(query)||i.unit.includes(query)||String(i.code||'').includes(query)):S.items;
  grid.innerHTML=f.map(it=>{
    const stk=it.stock||0;
    const cardClass='item-card'+(stk<=0?' stock-zero':stk<=LOW_STOCK_THRESHOLD?' stock-low':'');
    const stkHtml=stk<=0?`<span class="stock-badge-zero">🔴 نفد المخزون</span>`:stk<=LOW_STOCK_THRESHOLD?`<span class="stock-badge-low">🟡 ${stk} ${it.unit} — منخفض</span>`:`<span style="color:var(--teal);font-weight:700;">📦 ${stk} ${it.unit}</span>`;
    const priceHtml=it.price?`<div style="font-size:12px;color:var(--gold);font-weight:700;margin-top:2px;">💰 ${(it.price).toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2})} جنيه/وحدة</div>`:'';
    const batches=it.batches||[];
    const today=new Date().toISOString().split('T')[0];
    const soonest=batches.filter(b=>b.expiry).sort((a,b)=>a.expiry.localeCompare(b.expiry))[0];
    let expiryHtml='';
    if(soonest){
      const daysLeft=Math.round((new Date(soonest.expiry)-new Date(today))/(1000*60*60*24));
      if(daysLeft<0)expiryHtml=`<div style="font-size:11.5px;color:var(--crimson);font-weight:700;margin-top:2px;">⛔ فيه باتش منتهي الصلاحية</div>`;
      else if(daysLeft<=90)expiryHtml=`<div style="font-size:11.5px;color:#8a6d1a;font-weight:700;margin-top:2px;">⚠️ أقرب انتهاء صلاحية بعد ${daysLeft} يوم</div>`;
    }
    const bc=batches.length;
    const nameFz=bc>=5?'13px':bc>=3?'15px':bc>=1?'16px':'18px';
    return `<div class="${cardClass}">
      <div class="item-num">${it.id}</div>
      <div class="item-info">
        <div class="item-name" style="font-size:${nameFz};">${hl(it.name,query)}</div>
        ${it.code?`<div class="item-unit" style="font-weight:800;color:var(--purple);">كود: ${escHtml(it.code)}</div>`:''}
        <div class="item-unit">${it.unit}${it.note?' · '+it.note:''}</div>
        <div class="item-stock">${stkHtml}</div>
        ${priceHtml}
        ${expiryHtml}
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" style="background:var(--light);color:var(--navy);" onclick="openItemCardModal('${it.id}')" title="كارت الصنف (الباتشات)">🗂 ${batches.length?batches.length:''}</button>
        <button class="btn btn-sm" style="background:var(--light);color:var(--navy);" onclick="printSingleItemCard('${it.id}')" title="طباعة كارت هذا الصنف">🖨</button>
        <button class="btn btn-sm btn-warn" onclick="openEditItemModal('${it.id}')" title="تعديل">✏</button>
        <button class="btn btn-sm btn-danger" onclick="deleteItem('${it.id}')">✕</button>
      </div>
    </div>`;
  }).join('')||'<div style="color:var(--text3);padding:20px">لا توجد نتائج</div>';
}
function filterItems(q){renderItemsGrid(q);}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT MANAGER — سيستم الطباعة الموحد ═══════════════════════
// ═══════════════════════════════════════════════════════════════
const PM={
  queue:[],      // [{id,title,html,landscape}]
  activeId:null,
  _liveRunner:null,
  _nid:1,
  _id(){return 'pmj'+(this._nid++);},

  // ── حجم الورق بالـ mm
  _dims(paper,landscape){
    const d={A4:{w:210,h:297},A5:{w:148,h:210},Letter:{w:216,h:279},Legal:{w:216,h:356}}[paper]||{w:210,h:297};
    return landscape?{w:d.h,h:d.w}:d;
  },

  // ── استخراج صفحات .a4-page من HTML string
  _pages(html){
    const wrap=document.createElement('div');
    wrap.innerHTML=html;
    return Array.from(wrap.querySelectorAll('.a4-page'));
  },

  // ── قراءة الإعدادات من الـ UI
  _cfg(){
    const paper=document.getElementById('pmPaper').value;
    const ori=(document.querySelector('input[name=pmOri]:checked')||{}).value||'auto';
    const copies=Math.max(1,parseInt(document.getElementById('pmCopies').value)||1);
    const rangeAll=(document.querySelector('input[name=pmRange]:checked')||{}).value!=='range';
    const from=Math.max(1,parseInt(document.getElementById('pmRangeFrom').value)||1);
    const to=Math.max(1,parseInt(document.getElementById('pmRangeTo').value)||9999);
    const scale=parseInt(document.getElementById('pmScale').value)||100;
    const fit=document.getElementById('pmFitPage').checked;
    return{paper,ori,copies,rangeAll,from,to,scale,fit};
  },

  // ── فتح المعاينة بتقرير جديد
  open(html,title,landscape){
    this._liveRunner=null;
    const id=this._id();
    // لو نفس الـ HTML اتفتح قبل كده — حدّثه بدل ما تضيف
    const ex=this.queue.find(j=>j.html===html);
    if(ex){ex.landscape=!!landscape;this.activeId=ex.id;}
    else{this.queue.push({id,title:title||'تقرير',html,landscape:!!landscape});this.activeId=id;}
    this._render();
    document.getElementById('pmModal').classList.add('open');
    // تحديث اسم التقرير في الشريط
    document.getElementById('pmReportName').textContent=title||'';
  },

  openLive(previewHtml,runner){
    this._liveRunner=runner;
    const id=this._id();
    this.queue=[{id,title:'معاينة مباشرة',html:previewHtml,landscape:false}];
    this.activeId=id;
    this._render();
    document.getElementById('pmModal').classList.add('open');
    document.getElementById('pmReportName').textContent='معاينة مباشرة';
  },

  close(){document.getElementById('pmModal').classList.remove('open');},

  // ── رسم قائمة الانتظار والمعاينة
  _render(){this._renderQueue();this.updatePreview();},

  // أيقونة مناسبة لكل نوع تقرير — بس شكلية، مالهاش أي تأثير وظيفي
  _icon(title){
    const map={'اليومية':'📋','الأرشيف':'🗄️','الجرد':'📊','كروت':'🗂️','كارت':'🗂️',
      'الأصناف':'📦','44':'🩺','فاتورة':'🧾','سجل':'📜','الاستهلاك':'📈','الوارد':'📥'};
    for(const k in map){if((title||'').includes(k))return map[k];}
    return '📄';
  },
  _renderQueue(){
    const el=document.getElementById('pmQueue');
    const empty=document.getElementById('pmQueueEmpty');
    if(!this.queue.length){el.innerHTML='';empty.style.display='';return;}
    empty.style.display='none';
    el.innerHTML=this.queue.map(j=>`
      <div class="pm-queue-item${j.id===this.activeId?' active':''}" onclick="PM.setActive('${j.id}')">
        <div class="pm-queue-item-ico">${this._icon(j.title)}</div>
        <div class="pm-queue-item-name">${j.title}</div>
        <button class="pm-queue-del" onclick="event.stopPropagation();PM.removeJob('${j.id}')" title="حذف من القائمة">✕</button>
      </div>`).join('');
  },

  setActive(id){this.activeId=id;this._render();document.getElementById('pmReportName').textContent=(this.queue.find(j=>j.id===id)||{}).title||'';},
  removeJob(id){this.queue=this.queue.filter(j=>j.id!==id);if(this.activeId===id)this.activeId=this.queue[0]?.id||null;this._render();},

  // ── تحديث المعاينة
  updatePreview(){
    const s=this._cfg();
    const job=this.queue.find(j=>j.id===this.activeId)||this.queue[0];
    const area=document.getElementById('pmPreviewArea');
    if(!job){area.innerHTML='<div style="color:#eee;margin:auto;padding:40px;font-size:14px;text-align:center;">🖨️<br><br>لا توجد تقارير في القائمة</div>';document.getElementById('pmPageInfo').textContent='';return;}

    const landscape=s.ori==='auto'?job.landscape:s.ori==='landscape';
    const dims=this._dims(s.paper,landscape);
    const MM_TO_PX=3.7795;
    const pageWpx=dims.w*MM_TO_PX;
    const pageHpx=dims.h*MM_TO_PX;

    let allPages=this._pages(job.html);
    const totalPages=allPages.length;

    // ضبط نطاق الصفحات
    if(!s.rangeAll){
      const f=Math.max(1,s.from)-1;
      const t=Math.min(totalPages,s.to);
      allPages=allPages.slice(f,t);
    }
    // تحديث max الـ range inputs
    document.getElementById('pmRangeTo').max=totalPages;
    if(!parseInt(document.getElementById('pmRangeTo').value)||parseInt(document.getElementById('pmRangeTo').value)<1)
      document.getElementById('pmRangeTo').value=totalPages;

    // حساب مقياس العرض
    const availW=area.clientWidth-48;
    let dispScale=s.fit?Math.min(1,availW/pageWpx):s.scale/100;
    dispScale=Math.max(0.2,Math.min(2,dispScale));
    document.getElementById('pmScaleLbl').textContent=Math.round(dispScale*100)+'%';

    // رسم الصفحات
    const shown=allPages.length;
    const offset=s.rangeAll?0:s.from-1;
    area.innerHTML=allPages.map((pg,i)=>{
      const sw=Math.round(pageWpx*dispScale);
      const sh=Math.round(pageHpx*dispScale);
      return `<div class="pm-preview-page-wrap" style="width:${sw}px;height:${sh+26}px;flex-shrink:0;">
        <div style="width:${pageWpx}px;height:${pageHpx}px;transform:scale(${dispScale});transform-origin:top right;background:#fff;box-shadow:0 4px 20px rgba(0,0,0,.5);overflow:hidden;direction:rtl;">
          ${pg.outerHTML}
        </div>
        <div class="pm-page-num-badge">صفحة ${offset+i+1} من ${totalPages}</div>
      </div>`;
    }).join('');

    document.getElementById('pmPageInfo').textContent=
      `${totalPages} صفحة • ${s.paper} ${landscape?'أفقي':'عمودي'} • ${this.queue.length} تقرير`;
  },

  onScaleChange(){
    document.getElementById('pmFitPage').checked=false;
    document.getElementById('pmScaleLbl').textContent=document.getElementById('pmScale').value+'%';
    this.updatePreview();
  },

  onFitChange(){
    if(document.getElementById('pmFitPage').checked){
      const s=this._cfg();
      const job=this.queue.find(j=>j.id===this.activeId)||this.queue[0];
      if(!job)return;
      const landscape=s.ori==='auto'?job.landscape:s.ori==='landscape';
      const dims=this._dims(s.paper,landscape);
      const area=document.getElementById('pmPreviewArea');
      const availW=area.clientWidth-48;
      const fitPct=Math.round(Math.min(150,Math.max(30,(availW/(dims.w*3.7795))*100)));
      document.getElementById('pmScale').value=fitPct;
    }
    this.updatePreview();
  },

  stepCopies(d){
    const el=document.getElementById('pmCopies');
    el.value=Math.max(1,Math.min(99,(parseInt(el.value)||1)+d));
  },

  // ── بناء HTML الطباعة النهائي (كل التقارير + النسخ + النطاق)
  _buildPrintHtml(){
    const s=this._cfg();
    let oneSet='';
    this.queue.forEach(job=>{
      let pages=this._pages(job.html);
      if(!s.rangeAll&&job.id===this.activeId){
        pages=pages.slice(Math.max(0,s.from-1),s.to);
      }
      pages.forEach(p=>{oneSet+=p.outerHTML;});
    });
    let all='';
    for(let c=0;c<s.copies;c++)all+=oneSet;
    return all;
  },

  // ── طباعة
  // ملاحظة مهمة: الطباعة بقت بتحصل في نافذة/مستند مستقل تمامًا عن التطبيق
  // (مش جوه نفس صفحة الـ PWA). ده حل جذري لمشكلة "الصفحة البيضا" اللي كانت
  // بتحصل خصوصًا لما التطبيق شغّال كـ PWA مثبّت (standalone) على أندرويد/آيفون:
  // محرك الطباعة في وضع الـ standalone أحيانًا بياخد "لقطة" من الصفحة قبل ما
  // المحتوى يتحط فعلاً، أو بيتأثر بعناصر تانية في نفس الصفحة (سايدبار، مودالز،
  // position:fixed...). بفتح مستند طباعة جديد فاضي غير ده كله بيضمن إن اللي
  // بيتطبع هو بالظبط التقرير المطلوب وبس.
  print(){
    if(this._liveRunner){const r=this._liveRunner;this.close();setTimeout(()=>r(),120);return;}
    const s=this._cfg();
    const job=this.queue.find(j=>j.id===this.activeId)||this.queue[0];
    if(!job){toast('لا يوجد تقرير للطباعة','error');return;}
    const landscape=s.ori==='auto'?job.landscape:s.ori==='landscape';
    const dims=this._dims(s.paper,landscape);

    const html=this._buildPrintHtml();
    if(!html){toast('لا يوجد محتوى للطباعة — القسم اللي فشل: '+(job.title||'غير معروف'),'error');return;}

    // لازم نفتح النافذة فورًا وبشكل متزامن (مش جوه setTimeout/rAF) عشان المتصفح
    // يعتبرها ناتجة عن ضغطة المستخدم مباشرة ومايمنعهاش كـ popup.
    const printWin=window.open('','_blank','width=900,height=1200');
    if(!printWin){
      toast('المتصفح منع فتح نافذة الطباعة — من فضلك اسمح بالنوافذ المنبثقة (Popups) لهذا الموقع من إعدادات المتصفح وجرب تاني','error');
      return;
    }

    // بننسخ كل الـ CSS والخطوط المستخدمة في التطبيق لنفس النافذة الجديدة
    // عشان التقرير يطلع بنفس الشكل والألوان بالظبط.
    const styles=Array.from(document.querySelectorAll('style,link[rel="stylesheet"]')).map(el=>el.outerHTML).join('\n');

    printWin.document.open();
    printWin.document.write(`<!DOCTYPE html>
<html lang="ar" dir="rtl"><head><meta charset="UTF-8">
<title>طباعة — ${(job.title||'تقرير').replace(/</g,'')}</title>
${styles}
<style>
  @page{size:${dims.w}mm ${dims.h}mm;margin:0;}
  html,body{margin:0!important;padding:0!important;background:#777!important;height:auto!important;overflow:visible!important;}
  #a4PrintRoot{display:block!important;background:#777;padding:14px 0;}
  #a4PrintRoot .a4-page{margin:0 auto 14px;box-shadow:0 4px 18px rgba(0,0,0,.35);}
  .pm-print-bar{position:sticky;top:0;z-index:999;display:flex;gap:8px;align-items:center;
    padding:10px 16px;background:#0B1929;font-family:'Tajawal',Arial,sans-serif;}
  .pm-print-bar span{color:#C9A84C;font-size:13px;font-weight:700;flex:1;}
  .pm-print-bar button{padding:9px 18px;border:none;border-radius:8px;background:#16406B;color:#fff;
    font-weight:800;cursor:pointer;font-size:13.5px;font-family:'Tajawal',Arial,sans-serif;}
  .pm-print-bar button:hover{background:#1E5A8F;}
  .pm-print-bar button.pm-close{background:#3D5269;}
  /* يومية صرف الأدوية: بنثبّت ارتفاع الصفحة بالظبط على ارتفاع الورقة الحقيقي (${dims.h}mm)
     وبنمنع أي فيضان زيادة، من هنا في شاشة ما قبل الطباعة نفسها (مش بس وقت الطباعة الفعلية)،
     عشان اللي تشوفه قبل ما تدوس "اطبع الآن" يبقى هو بالظبط اللي هيتطبع - من غير تقسيم غير متوقع
     لصفحة تانية ومن غير أي قص نص في نص الجدول. */
  .a4-daily-handwriting{height:${dims.h}mm!important;max-height:${dims.h}mm!important;overflow:hidden!important;}
  @media print{.pm-print-bar{display:none!important;} html,body,#a4PrintRoot{background:#fff!important;padding:0!important;}
    #a4PrintRoot .a4-page{box-shadow:none!important;margin:0 auto!important;}}
</style>
</head><body>
<div class="pm-print-bar">
  <span>معاينة الطباعة — ${(job.title||'تقرير').replace(/</g,'')}</span>
  <button onclick="window.print()">🖨 اطبع الآن</button>
  <button class="pm-close" onclick="window.close()">إغلاق</button>
</div>
<div id="a4PrintRoot">${html}</div>
</body></html>`);
    printWin.document.close();

    this.close();

    // نستنى تحميل الخطوط فعليًا قبل أول محاولة طباعة تلقائية (مش وقت ثابت بس)
    const triggerAutoPrint=()=>{
      try{
        printWin.focus();
        printWin.print();
      }catch(e){/* لو المستخدم قفل النافذة أو حصل خطأ، زر "اطبع الآن" لسه شغال */}
    };
    printWin.onload=()=>{
      if(printWin.document.fonts&&printWin.document.fonts.ready){
        printWin.document.fonts.ready.then(()=>setTimeout(triggerAutoPrint,300));
      }else{
        setTimeout(triggerAutoPrint,450);
      }
    };
    // نسخة احتياطية لو onload اتأخر أو مانفعش لأي سبب
    setTimeout(()=>{if(printWin&&!printWin.closed)triggerAutoPrint();},1400);
  },

  // ── تصدير PDF مباشر (تنزيل فعلي للملف — من غير المرور على نافذة الطباعة خالص)
  exportPdf(){
    if(typeof html2pdf==='undefined'){
      toast('مكتبة تصدير الـ PDF لسه بتتحمّل، جرب تاني بعد ثانيتين','error');
      return;
    }
    const s=this._cfg();
    const job=this.queue.find(j=>j.id===this.activeId)||this.queue[0];
    if(!job){toast('لا يوجد تقرير للتصدير','error');return;}
    const landscape=(s.ori==='auto'?job.landscape:s.ori==='landscape');
    const html=this._buildPrintHtml();
    if(!html){toast('لا يوجد محتوى للتصدير','error');return;}

    this.close();

    // شاشة تحميل شفافة بتغطي المحتوى بصريًا وقت الرسم — المحتوى نفسه هيبقى ظاهر وعادي
    // جوه الصفحة (مش مخفي بأي طريقة) عشان نضمن إن المتصفح يرسمه فعلاً، والشاشة دي بس بتغطيه بصريًا.
    const overlay=document.createElement('div');
    overlay.id='pdfLoadingOverlay';
    overlay.style.cssText='position:fixed;inset:0;z-index:99999;background:#0B1929;display:flex;'
      +'align-items:center;justify-content:center;color:#fff;font-size:16px;font-family:Tajawal,Arial,sans-serif;'
      +'flex-direction:column;gap:10px;';
    overlay.innerHTML='<div style="font-size:32px;">⏳</div><div>جاري تجهيز ملف PDF...</div>';
    document.body.appendChild(overlay);

    const container=document.createElement('div');
    container.id='pdfExportContainer';
    container.innerHTML=html;
    container.style.cssText='position:fixed;top:0;left:0;right:0;z-index:99998;background:#fff;';
    document.body.appendChild(container);

    // نضبط فواصل الصفحات يدويًا (بدل ما نسيب المكتبة تحاول تخمّنها) — بيمنع صفحة أولى فاضية زيادة
    const pageEls=container.querySelectorAll('.a4-page');
    pageEls.forEach(function(p,i){
      p.style.pageBreakBefore=i===0?'avoid':'always';
      p.style.pageBreakInside='avoid';
      p.style.margin='0 auto';
    });

    function cleanup(){
      if(overlay.parentNode)document.body.removeChild(overlay);
      if(container.parentNode)document.body.removeChild(container);
    }

    if(!pageEls.length){
      cleanup();
      alert('خطأ: المحتوى المطلوب طباعته فاضي أو مش متكوّن صح. القسم اللي فشل: '+(job.title||'غير معروف'));
      return;
    }

    // تصدير PDF مباشر بيعتمد على تصوير كل صفحة كصورة (html2canvas)، وده بياخد وقت طويل جدًا
    // ويعلّق المتصفح مع عدد كبير من الصفحات (زي طباعة فواتير كل المرضى دفعة واحدة).
    // وعلى الموبايل بالذات المعالجة أبطأ بكتير من الكمبيوتر، فبنكون أكتر تحفظًا في عدد الصفحات والدقة.
    // في الحالة دي الأنسب هو نظام الطباعة العادي (🖨 طباعة الآن) واختيار "حفظ كـ PDF" من نافذة الطباعة،
    // لأنه بيتعامل مع أي عدد صفحات فورًا (بدون رسم أي صورة) وهو نفس الأسلوب المفروض يكون أسرع دايمًا على الموبايل.
    const isMobile=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||'')||(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches);
    // على الموبايل التصوير بـ html2canvas بطيء جدًا مهما كان عدد الصفحات، فالأسرع دايمًا هو نظام
    // الطباعة الأصلي للجهاز (يدعم "حفظ كـ PDF" في نافذة المشاركة/الطباعة على أندرويد وآيفون بسرعة فورية).
    const PDF_DIRECT_MAX_PAGES=isMobile?0:10;
    if(pageEls.length>PDF_DIRECT_MAX_PAGES){
      cleanup();
      const msg=isMobile
        ?('على الموبايل، تصدير PDF المباشر بطيء جدًا وممكن يعلّق الجهاز حتى مع صفحة واحدة.\n\nهيتفتحلك نظام الطباعة دلوقتي — من قائمة المشاركة/الطابعة اختار "حفظ كـ PDF" (Save as PDF)، وده هيدّيك نفس النتيجة فورًا بدون أي انتظار، وهو الأسلوب الموصى بيه للموبايل.')
        :('عدد الصفحات كبير ('+pageEls.length+' صفحة) وتصدير PDF المباشر مش مناسب لعدد كبير كده (ممكن ياخد وقت طويل جدًا أو يعلّق المتصفح).\n\nهيتفتحلك نظام الطباعة العادي دلوقتي — اختار "حفظ كـ PDF" (Save as PDF) من قائمة الطابعة في نافذة الطباعة، وده هيدّيك نفس النتيجة فورًا لأي عدد صفحات.');
      alert(msg);
      PM.print();
      return;
    }

    const paperFormat=(s.paper||'A4').toLowerCase();
    const opt={
      margin:0,
      filename:(job.title||'تقرير')+'.pdf',
      image:{type:'jpeg',quality:isMobile?0.9:0.98},
      html2canvas:{scale:isMobile?1:(pageEls.length>4?1.5:2),useCORS:true,logging:false,backgroundColor:'#ffffff'},
      jsPDF:{unit:'mm',format:paperFormat,orientation:landscape?'landscape':'portrait'},
      pagebreak:{mode:'css'}
    };

    // مؤقّت أمان: لو الرسم أخد أكتر من الوقت ده من غير أي نتيجة، نوضّح للمستخدم إنه لسه شغال
    // (من غير ما نلغي العملية، عشان ميحصلش تعارض مع تحميل بيحصل فعلاً) — بنستنى وقت أقل على الموبايل
    let pdfDone=false;
    const slowNotice=setTimeout(function(){
      if(!pdfDone)toast('⏳ لسه بيجهّز الملف... لو استمر طويل استخدم زرار "🖨 طباعة الآن" واحفظ كـ PDF بدلاً منه','info');
    },isMobile?7000:12000);

    // تأخير بسيط عشان نضمن إن المتصفح رسم المحتوى فعليًا قبل ما نبدأ نلتقطه كصورة
    setTimeout(function(){
      html2pdf().set(opt).from(container).save().then(function(){
        pdfDone=true;clearTimeout(slowNotice);
        cleanup();
        toast('✓ تم تنزيل ملف PDF','success');
      }).catch(function(err){
        pdfDone=true;clearTimeout(slowNotice);
        cleanup();
        // بنعرض رسالة الخطأ فعليًا على الشاشة (مش بس في الكونسول) عشان تقدر تبعتهالنا
        alert('حصل خطأ أثناء إنشاء ملف الـ PDF:\n\n'+(err&&err.message?err.message:String(err))+'\n\nجرب زرار "🖨 طباعة الآن" واختار "حفظ كـ PDF" بدلاً من التصدير المباشر.');
      });
    },300);
  }
};

// ── Wrappers للتوافق مع كل نقاط الاستدعاء الموجودة
const _titleGuesses={
  printDailyReport:'تقرير اليومية',printArchiveDay:'تقرير الأرشيف',
  printInventory:'تقرير الجرد',printItemCardsA4All:'كروت الأصناف',
  printSingleItemCard:'كارت صنف',printItemsInStock:'شيت الأصناف',
  printSeha44:'صحة 44',printInvoice:'فاتورة',printPatientHistory:'سجل المريض',
  printConsumption:'تحليل الاستهلاك'
};
function showA4PrintPreview(html,landscape){
  let title='تقرير';
  try{const st=new Error().stack||'';for(const[fn,nm]of Object.entries(_titleGuesses)){if(st.includes(fn)){title=nm;break;}}}catch(e){}
  PM.open(html,title,landscape);
}
function showLivePrintPreview(previewHtml,runner){PM.openLive(previewHtml,runner);}
function confirmPrintFromPreview(){PM.print();}
function setTempLandscapePage(){/* handled by PM now */}

// ═══════════════════════════════════════════════════════════════
// ══ CONSUMPTION ANALYSIS & REORDER PLANNING ═════════════════════
// ═══════════════════════════════════════════════════════════════
const MONTHS_HISTORY=3;   // عدد شهور الاستهلاك اللي بيتبنى عليها المتوسط
const MONTHS_COVERAGE=5;  // عدد الشهور اللي المفروض الطلبية تغطيها
let _consumptionRows=[];

const ARABIC_MONTH_NAMES=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function monthKeyLabel(mk){
  const [y,mo]=mk.split('-');
  return ARABIC_MONTH_NAMES[parseInt(mo)-1]+' '+y;
}
function shiftMonthKey(mk,offset){
  const [y,mo]=mk.split('-').map(Number);
  const d=new Date(y,mo-1+offset,1);
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
}
function getLastNMonthKeys(n){
  const cm=getMonthKey(S.date||new Date().toISOString().split('T')[0]);
  const arr=[];
  for(let i=n-1;i>=0;i--){arr.push(shiftMonthKey(cm,-i));}
  return arr; // من الأقدم للأحدث
}

// يحسب إجمالي المنصرف لكل صنف لكل شهر من الشهور المطلوبة (من اليومية الحالية + الأرشيف)
function computeMonthlyConsumption(monthKeys){
  const result={}; // {monthKey: {itemName: qty}}
  monthKeys.forEach(mk=>result[mk]={});
  const allDays={...S.daily,...S.archive};
  Object.keys(allDays).forEach(day=>{
    const mk=getMonthKey(day);
    if(!result[mk])return;
    (allDays[day]||[]).forEach(row=>{
      Object.entries(row.items||{}).forEach(([name,qty])=>{
        result[mk][name]=(result[mk][name]||0)+(qty||0);
      });
    });
  });
  return result;
}

function buildConsumptionRows(monthKeys){
  monthKeys=monthKeys||getLastNMonthKeys(MONTHS_HISTORY);
  const consumption=computeMonthlyConsumption(monthKeys);
  const sortedItems=[...S.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  _consumptionRows=sortedItems.map(it=>{
    const months=monthKeys.map(mk=>consumption[mk][it.name]||0);
    const avg=months.reduce((s,v)=>s+v,0)/monthKeys.length;
    const stock=it.stock||0;
    const toOrder=Math.max(0,Math.ceil(avg*MONTHS_COVERAGE-stock));
    return{
      name:it.name,
      unit:it.unit,
      months:months,      // قابلة للتعديل
      avg:avg,            // قابل للتعديل
      stock:stock,        // قابل للتعديل (تخطيطي فقط)
      toOrder:toOrder,    // قابل للتعديل
      monthKeys:monthKeys
    };
  });
}

// فتح مركز الطباعة الموحّد
function openPrintCenter(){
  document.getElementById('printCenterModal').classList.add('open');
}

function openConsumptionModal(){
  if(!S.items.length){toast('لا توجد أصناف مسجلة بعد','error');return;}
  const mks=getLastNMonthKeys(MONTHS_HISTORY);
  document.getElementById('consMonthPick1').value=mks[0];
  document.getElementById('consMonthPick2').value=mks[1];
  document.getElementById('consMonthPick3').value=mks[2];
  buildConsumptionRows(mks);
  document.getElementById('consMonth1Label').textContent=monthKeyLabel(mks[0]);
  document.getElementById('consMonth2Label').textContent=monthKeyLabel(mks[1]);
  document.getElementById('consMonth3Label').textContent=monthKeyLabel(mks[2]);
  document.getElementById('consumptionSearch').value='';
  renderConsumptionTable('');
  document.getElementById('consumptionModal').classList.add('open');
}

// بيطبق الـ3 شهور اللي المستخدم اختارهم من الـ month pickers ويعيد حساب الجدول عليهم
function applyConsumptionMonths(){
  const m1=document.getElementById('consMonthPick1').value;
  const m2=document.getElementById('consMonthPick2').value;
  const m3=document.getElementById('consMonthPick3').value;
  if(!m1||!m2||!m3){toast('اختار الثلاث شهور الأول','error');return;}
  const set=new Set([m1,m2,m3]);
  if(set.size<3){toast('اختار 3 شهور مختلفة عن بعض','error');return;}
  const mks=[m1,m2,m3].sort(); // من الأقدم للأحدث
  buildConsumptionRows(mks);
  document.getElementById('consMonth1Label').textContent=monthKeyLabel(mks[0]);
  document.getElementById('consMonth2Label').textContent=monthKeyLabel(mks[1]);
  document.getElementById('consMonth3Label').textContent=monthKeyLabel(mks[2]);
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
  toast('✓ اتحسب الاستهلاك على الشهور المختارة','success');
}

function recalcConsumptionAll(){
  const mks=(_consumptionRows.length?_consumptionRows[0].monthKeys:null)||getLastNMonthKeys(MONTHS_HISTORY);
  buildConsumptionRows(mks);
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
  toast('✓ تم إعادة الحساب من بيانات النظام الحالية','success');
}

function renderConsumptionTable(q){
  const query=(q||'').trim().toLowerCase();
  const body=document.getElementById('consumptionBody');
  const noData=document.getElementById('consumptionNoData');
  const filtered=_consumptionRows.filter(r=>!query||r.name.toLowerCase().includes(query));
  if(!filtered.length){
    body.innerHTML='';
    noData.style.display='block';
    return;
  }
  noData.style.display='none';
  body.innerHTML=filtered.map(function(r){
    const realIdx=_consumptionRows.indexOf(r);
    let tr='<tr>';
    tr+='<td>'+(realIdx+1)+'</td>';
    tr+='<td class="a4-name-cell">'+r.name+'</td>';
    r.months.forEach(function(v,mi){
      tr+='<td><input type="number" min="0" step="1" value="'+v+'" style="width:60px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;" onchange="onConsumptionMonthEdit('+realIdx+','+mi+',this.value)"></td>';
    });
    tr+='<td><input type="number" min="0" step="0.1" value="'+r.avg.toFixed(1)+'" style="width:65px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;font-weight:700;" onchange="onConsumptionAvgEdit('+realIdx+',this.value)"></td>';
    tr+='<td><input type="number" min="0" step="1" value="'+r.stock+'" style="width:65px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;" onchange="onConsumptionStockEdit('+realIdx+',this.value)"></td>';
    tr+='<td style="background:var(--gold3);"><input type="number" min="0" step="1" value="'+r.toOrder+'" style="width:70px;text-align:center;border:1px solid var(--gold);border-radius:4px;padding:3px;font-weight:900;color:var(--navy);background:transparent;" onchange="onConsumptionOrderEdit('+realIdx+',this.value)"></td>';
    tr+='</tr>';
    return tr;
  }).join('');
}

function recalcRowDerived(idx){
  const r=_consumptionRows[idx];
  r.avg=r.months.reduce((s,v)=>s+v,0)/(r.months.length||MONTHS_HISTORY);
  r.toOrder=Math.max(0,Math.ceil(r.avg*MONTHS_COVERAGE-r.stock));
}

function onConsumptionMonthEdit(idx,monthIdx,val){
  const r=_consumptionRows[idx];
  r.months[monthIdx]=Math.max(0,parseFloat(val)||0);
  recalcRowDerived(idx);
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
}
function onConsumptionAvgEdit(idx,val){
  const r=_consumptionRows[idx];
  r.avg=Math.max(0,parseFloat(val)||0);
  r.toOrder=Math.max(0,Math.ceil(r.avg*MONTHS_COVERAGE-r.stock));
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
}
function onConsumptionStockEdit(idx,val){
  const r=_consumptionRows[idx];
  r.stock=Math.max(0,parseFloat(val)||0);
  r.toOrder=Math.max(0,Math.ceil(r.avg*MONTHS_COVERAGE-r.stock));
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
}
function onConsumptionOrderEdit(idx,val){
  const r=_consumptionRows[idx];
  r.toOrder=Math.max(0,parseFloat(val)||0);
  renderConsumptionTable(document.getElementById('consumptionSearch').value||'');
}

function exportConsumptionExcel(){
  if(!_consumptionRows.length){toast('لا توجد بيانات للتصدير','error');return;}
  const mks=_consumptionRows[0].monthKeys;
  const wb=XLSX.utils.book_new();
  const data=_consumptionRows.map(function(r,i){
    return{
      'm':i+1,
      'اسم الصنف':r.name,
      [monthKeyLabel(mks[0])]:r.months[0],
      [monthKeyLabel(mks[1])]:r.months[1],
      [monthKeyLabel(mks[2])]:r.months[2],
      'متوسط شهري':Number(r.avg.toFixed(1)),
      'الرصيد الحالي':r.stock,
      'الكمية المطلوبة (5 شهور)':r.toOrder
    };
  });
  const ws=XLSX.utils.json_to_sheet(data);
  ws['!cols']=[{wch:5},{wch:32},{wch:14},{wch:14},{wch:14},{wch:14},{wch:14},{wch:20}];
  ws['!views']=[{rightToLeft:true}];
  XLSX.utils.book_append_sheet(wb,ws,'تحليل_الاستهلاك');
  XLSX.writeFile(wb,'تحليل_الاستهلاك_وطلب_الأصناف.xlsx');
  toast('✓ تم تصدير التحليل','success');
}

function printConsumptionA4(){
  if(!_consumptionRows.length){toast('لا توجد بيانات للطباعة','error');return;}
  const mks=_consumptionRows[0].monthKeys;
  const ROWS_PER_PAGE=24;
  const pages=[];
  for(let i=0;i<_consumptionRows.length;i+=ROWS_PER_PAGE){pages.push(_consumptionRows.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(r,i){
      let tr='<tr>';
      tr+='<td>'+(pageIdx*ROWS_PER_PAGE+i+1)+'</td>';
      tr+='<td class="a4-name-cell">'+r.name+'</td>';
      r.months.forEach(function(v){tr+='<td>'+v+'</td>';});
      tr+='<td>'+r.avg.toFixed(1)+'</td>';
      tr+='<td>'+r.stock+'</td>';
      tr+='<td><strong>'+r.toOrder+'</strong></td>';
      tr+='</tr>';
      return tr;
    }).join('');
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page a4-page-bw" style="width:auto;min-width:277mm;min-height:0;">';
    page+='<div class="a4-header">';
    page+='<div><h1>📈 تحليل الاستهلاك وطلب الأصناف</h1>';
    const monthsUsed=_consumptionRows.length?_consumptionRows[0].monthKeys.map(monthKeyLabel).join(' / '):'';
    page+='<div class="a4-sub">نظام صرف الأدوية | استهلاك شهور: '+monthsUsed+' | تغطية '+MONTHS_COVERAGE+' شهور | تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<table class="a4-table a4-table-bw"><thead><tr>';
    page+='<th style="width:24px;">#</th><th class="a4-name-col">اسم الصنف</th>';
    mks.forEach(function(mk){page+='<th>'+monthKeyLabel(mk)+'</th>';});
    page+='<th>متوسط شهري</th><th>الرصيد الحالي</th><th>الكمية المطلوبة</th>';
    page+='</tr></thead><tbody>'+rowsHtml+'</tbody></table>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد الأصناف: '+_consumptionRows.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html, true);
}

// ═══════════════════════════════════════════════════════════════
// ══ ANNUAL NEEDS SHEET (شيت الاحتياج السنوي للأصناف) ═══════════
// ═══════════════════════════════════════════════════════════════
const ANNUAL_MONTHS_HISTORY=3;   // عدد شهور الاستهلاك اللي بيتم اختيارها لحساب المتوسط
const ANNUAL_COVERAGE=12;        // مدة التغطية المطلوبة بالشهور
let _annualNeedsRows=[];

function buildAnnualNeedsRows(monthKeys){
  monthKeys=monthKeys||getLastNMonthKeys(ANNUAL_MONTHS_HISTORY);
  const consumption=computeMonthlyConsumption(monthKeys);
  const sortedItems=[...S.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  _annualNeedsRows=sortedItems.map(it=>{
    const months=monthKeys.map(mk=>consumption[mk][it.name]||0);
    const avg=months.reduce((s,v)=>s+v,0)/monthKeys.length;
    const stock=it.stock||0;
    const annualNeed=avg*ANNUAL_COVERAGE;
    const toOrder=Math.max(0,Math.ceil(annualNeed-stock));
    const price=it.price||0;
    const value=toOrder*price;
    return{name:it.name,unit:it.unit,months:months,avg:avg,annualNeed:annualNeed,stock:stock,toOrder:toOrder,price:price,value:value,monthKeys:monthKeys};
  });
}

function openAnnualNeedsModal(){
  if(!S.items.length){toast('لا توجد أصناف مسجلة بعد','error');return;}
  const mks=getLastNMonthKeys(ANNUAL_MONTHS_HISTORY);
  document.getElementById('annMonthPick1').value=mks[0];
  document.getElementById('annMonthPick2').value=mks[1];
  document.getElementById('annMonthPick3').value=mks[2];
  buildAnnualNeedsRows(mks);
  document.getElementById('annMonth1Label').textContent=monthKeyLabel(mks[0]);
  document.getElementById('annMonth2Label').textContent=monthKeyLabel(mks[1]);
  document.getElementById('annMonth3Label').textContent=monthKeyLabel(mks[2]);
  document.getElementById('annualNeedsSearch').value='';
  renderAnnualNeedsTable('');
  document.getElementById('annualNeedsModal').classList.add('open');
}

// بيطبق الـ3 شهور اللي المستخدم اختارهم ويعيد حساب الاحتياج السنوي عليهم
function applyAnnualNeedsMonths(){
  const m1=document.getElementById('annMonthPick1').value;
  const m2=document.getElementById('annMonthPick2').value;
  const m3=document.getElementById('annMonthPick3').value;
  if(!m1||!m2||!m3){toast('اختار الثلاث شهور الأول','error');return;}
  const set=new Set([m1,m2,m3]);
  if(set.size<3){toast('اختار 3 شهور مختلفة عن بعض','error');return;}
  const mks=[m1,m2,m3].sort();
  buildAnnualNeedsRows(mks);
  document.getElementById('annMonth1Label').textContent=monthKeyLabel(mks[0]);
  document.getElementById('annMonth2Label').textContent=monthKeyLabel(mks[1]);
  document.getElementById('annMonth3Label').textContent=monthKeyLabel(mks[2]);
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
  toast('✓ اتحسب الاحتياج السنوي على الشهور المختارة','success');
}

function renderAnnualNeedsTable(q){
  const query=(q||'').trim().toLowerCase();
  const body=document.getElementById('annualNeedsBody');
  const noData=document.getElementById('annualNeedsNoData');
  const filtered=_annualNeedsRows.filter(r=>!query||r.name.toLowerCase().includes(query));
  if(!filtered.length){
    body.innerHTML='';
    noData.style.display='block';
    updateAnnualNeedsTotalValue();
    return;
  }
  noData.style.display='none';
  body.innerHTML=filtered.map(function(r){
    const realIdx=_annualNeedsRows.indexOf(r);
    let tr='<tr>';
    tr+='<td>'+(realIdx+1)+'</td>';
    tr+='<td class="a4-name-cell">'+r.name+'</td>';
    r.months.forEach(function(v,mi){
      tr+='<td><input type="number" min="0" step="1" value="'+v+'" style="width:60px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;" onchange="onAnnualMonthEdit('+realIdx+','+mi+',this.value)"></td>';
    });
    tr+='<td><input type="number" min="0" step="0.1" value="'+r.avg.toFixed(1)+'" style="width:65px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;font-weight:700;" onchange="onAnnualAvgEdit('+realIdx+',this.value)"></td>';
    tr+='<td style="color:var(--text3);font-weight:700;">'+Math.ceil(r.annualNeed)+'</td>';
    tr+='<td><input type="number" min="0" step="1" value="'+r.stock+'" style="width:65px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;" onchange="onAnnualStockEdit('+realIdx+',this.value)"></td>';
    tr+='<td style="background:var(--gold3);"><input type="number" min="0" step="1" value="'+r.toOrder+'" style="width:70px;text-align:center;border:1px solid var(--gold);border-radius:4px;padding:3px;font-weight:900;color:var(--navy);background:transparent;" onchange="onAnnualOrderEdit('+realIdx+',this.value)"></td>';
    tr+='<td><input type="number" min="0" step="0.01" value="'+r.price+'" style="width:75px;text-align:center;border:1px solid var(--border);border-radius:4px;padding:3px;" onchange="onAnnualPriceEdit('+realIdx+',this.value)"></td>';
    tr+='<td style="font-weight:900;color:#6C3483;">'+(r.value>0?r.value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'—')+'</td>';
    tr+='</tr>';
    return tr;
  }).join('');
  updateAnnualNeedsTotalValue();
}

function updateAnnualNeedsTotalValue(){
  const el=document.getElementById('annualNeedsTotalValue');
  if(!el)return;
  const total=_annualNeedsRows.reduce((s,r)=>s+(r.value||0),0);
  el.textContent='إجمالي قيمة الاحتياج السنوي: '+total.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' جنيه';
}

function recalcAnnualRowDerived(idx){
  const r=_annualNeedsRows[idx];
  r.avg=r.months.reduce((s,v)=>s+v,0)/(r.months.length||ANNUAL_MONTHS_HISTORY);
  r.annualNeed=r.avg*ANNUAL_COVERAGE;
  r.toOrder=Math.max(0,Math.ceil(r.annualNeed-r.stock));
  r.value=r.toOrder*r.price;
}
function onAnnualMonthEdit(idx,monthIdx,val){
  const r=_annualNeedsRows[idx];
  r.months[monthIdx]=Math.max(0,parseFloat(val)||0);
  recalcAnnualRowDerived(idx);
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
}
function onAnnualAvgEdit(idx,val){
  const r=_annualNeedsRows[idx];
  r.avg=Math.max(0,parseFloat(val)||0);
  r.annualNeed=r.avg*ANNUAL_COVERAGE;
  r.toOrder=Math.max(0,Math.ceil(r.annualNeed-r.stock));
  r.value=r.toOrder*r.price;
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
}
function onAnnualStockEdit(idx,val){
  const r=_annualNeedsRows[idx];
  r.stock=Math.max(0,parseFloat(val)||0);
  r.toOrder=Math.max(0,Math.ceil(r.annualNeed-r.stock));
  r.value=r.toOrder*r.price;
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
}
function onAnnualOrderEdit(idx,val){
  const r=_annualNeedsRows[idx];
  r.toOrder=Math.max(0,parseFloat(val)||0);
  r.value=r.toOrder*r.price;
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
}
function onAnnualPriceEdit(idx,val){
  const r=_annualNeedsRows[idx];
  r.price=Math.max(0,parseFloat(val)||0);
  r.value=r.toOrder*r.price;
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
}
function recalcAnnualNeedsAll(){
  const mks=(_annualNeedsRows.length?_annualNeedsRows[0].monthKeys:null)||getLastNMonthKeys(ANNUAL_MONTHS_HISTORY);
  buildAnnualNeedsRows(mks);
  renderAnnualNeedsTable(document.getElementById('annualNeedsSearch').value||'');
  toast('✓ تم إعادة الحساب من بيانات النظام الحالية','success');
}

function printAnnualNeedsA4(){
  if(!_annualNeedsRows.length){toast('لا توجد بيانات للطباعة','error');return;}
  const mks=_annualNeedsRows[0].monthKeys;
  const ROWS_PER_PAGE=22;
  const pages=[];
  for(let i=0;i<_annualNeedsRows.length;i+=ROWS_PER_PAGE){pages.push(_annualNeedsRows.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  const grandTotalValue=_annualNeedsRows.reduce((s,r)=>s+(r.value||0),0);
  const fmtMoney=v=>v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(r,i){
      let tr='<tr>';
      tr+='<td>'+(pageIdx*ROWS_PER_PAGE+i+1)+'</td>';
      tr+='<td class="a4-name-cell">'+r.name+'</td>';
      r.months.forEach(function(v){tr+='<td>'+v+'</td>';});
      tr+='<td>'+r.avg.toFixed(1)+'</td>';
      tr+='<td>'+Math.ceil(r.annualNeed)+'</td>';
      tr+='<td>'+r.stock+'</td>';
      tr+='<td><strong>'+r.toOrder+'</strong></td>';
      tr+='<td>'+(r.price>0?fmtMoney(r.price):'—')+'</td>';
      tr+='<td><strong>'+(r.value>0?fmtMoney(r.value):'—')+'</strong></td>';
      tr+='</tr>';
      return tr;
    }).join('');
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page a4-page-bw" style="width:auto;min-width:277mm;min-height:0;">';
    page+='<div class="a4-header">';
    page+='<div><h1>📦 الاحتياج السنوي للأصناف</h1>';
    const monthsUsed=_annualNeedsRows.length?_annualNeedsRows[0].monthKeys.map(monthKeyLabel).join(' / '):'';
    page+='<div class="a4-sub">نظام صرف الأدوية | استهلاك شهور: '+monthsUsed+' | تغطية '+ANNUAL_COVERAGE+' شهر | تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<table class="a4-table a4-table-bw"><thead><tr>';
    page+='<th style="width:24px;">#</th><th class="a4-name-col">اسم الصنف</th>';
    mks.forEach(function(mk){page+='<th>'+monthKeyLabel(mk)+'</th>';});
    page+='<th>متوسط شهري</th><th>الاحتياج السنوي</th><th>الرصيد الحالي</th><th>الكمية المطلوب توفيرها</th><th>سعر الوحدة</th><th>القيمة (جنيه)</th>';
    page+='</tr></thead><tbody>'+rowsHtml+'</tbody></table>';
    if(isLastPage){
      page+='<div class="a4-footer" style="justify-content:flex-end;"><span style="font-weight:900;">إجمالي قيمة الاحتياج السنوي: '+fmtMoney(grandTotalValue)+' جنيه</span></div>';
    }
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد الأصناف: '+_annualNeedsRows.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html, true);
}

function exportAnnualNeedsExcel(){
  if(!_annualNeedsRows.length){toast('لا توجد بيانات للتصدير','error');return;}
  const mks=_annualNeedsRows[0].monthKeys;
  const rowsData=[..._annualNeedsRows];

  const wb=XLSX.utils.book_new();
  function CE(r,c){return XLSX.utils.encode_cell({r,c});}

  const totalCols=10; // 0..10 => 11 عمود (بعد إضافة سعر الوحدة والقيمة)

  const bThin={top:{style:'thin',color:{rgb:'C5D9E8'}},bottom:{style:'thin',color:{rgb:'C5D9E8'}},left:{style:'thin',color:{rgb:'C5D9E8'}},right:{style:'thin',color:{rgb:'C5D9E8'}}};
  const bMedNav={top:{style:'medium',color:{rgb:'0B1929'}},bottom:{style:'medium',color:{rgb:'0B1929'}},left:{style:'thin',color:{rgb:'3D5269'}},right:{style:'thin',color:{rgb:'3D5269'}}};
  const bGold={top:{style:'medium',color:{rgb:'C9A84C'}},bottom:{style:'double',color:{rgb:'C9A84C'}},left:{style:'thin',color:{rgb:'C9A84C'}},right:{style:'thin',color:{rgb:'C9A84C'}}};
  const bPurple={top:{style:'medium',color:{rgb:'6C3483'}},bottom:{style:'double',color:{rgb:'6C3483'}},left:{style:'thin',color:{rgb:'6C3483'}},right:{style:'thin',color:{rgb:'6C3483'}}};

  const center2={horizontal:'center',vertical:'center',readingOrder:2,wrapText:true};
  const right2={horizontal:'right',vertical:'center',readingOrder:2};

  const S_TITLE={font:{bold:true,sz:22,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0B1929'}},alignment:{horizontal:'center',vertical:'center',readingOrder:2},border:{bottom:{style:'thick',color:{rgb:'C9A84C'}}}};
  const S_SUB={font:{sz:11,color:{rgb:'0B1929'},name:'Calibri'},fill:{fgColor:{rgb:'D9EAF5'}},alignment:{...center2},border:bThin};
  const S_SUBR={...S_SUB,alignment:{...right2}};
  const S_SUBL={...S_SUB,alignment:{horizontal:'left',vertical:'center',readingOrder:2}};

  const S_HDR_NUM={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0B1929'}},alignment:{...center2},border:bMedNav};
  const S_HDR_NAME={...S_HDR_NUM,alignment:{...right2}};
  const S_HDR_MONTH={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'6C3483'}},alignment:{...center2},border:bMedNav};
  const S_HDR_AVG={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'0E6E8C'}},alignment:{...center2},border:bMedNav};
  const S_HDR_NEED={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'1A7A4A'}},alignment:{...center2},border:bMedNav};
  const S_HDR_STOCK={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'B5302A'}},alignment:{...center2},border:bMedNav};
  const S_HDR_ORDER={font:{bold:true,sz:11,color:{rgb:'0B1929'},name:'Calibri'},fill:{fgColor:{rgb:'C9A84C'}},alignment:{...center2},border:bMedNav};
  const S_HDR_PRICE={font:{bold:true,sz:10,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'7A5C1E'}},alignment:{...center2},border:bMedNav};
  const S_HDR_VALUE={font:{bold:true,sz:11,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'6C3483'}},alignment:{...center2},border:bMedNav};

  function rowBg(even){return even?{rgb:'FFFFFF'}:{rgb:'EAF4FB'};}
  function S_NUM(even){return{font:{sz:10,color:{rgb:'000000'},name:'Calibri',italic:true},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_NAME(even){return{font:{sz:11,bold:true,color:{rgb:'0B1929'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...right2},border:bThin};}
  function S_MONTH_D(even){return{font:{sz:11,color:{rgb:'4B2E6B'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_AVG_D(even){return{font:{sz:11,bold:true,color:{rgb:'0E6E8C'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_NEED_D(even){return{font:{sz:11,bold:true,color:{rgb:'1A7A4A'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_STOCK_D(even){return{font:{sz:11,color:{rgb:'B5302A'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin};}
  function S_ORDER_D(even){return{font:{sz:12,bold:true,color:{rgb:'6B4E00'},name:'Calibri'},fill:{fgColor:even?{rgb:'FDF3D6'}:{rgb:'FBEAB5'}},alignment:{...center2},border:{top:{style:'thin',color:{rgb:'C9A84C'}},bottom:{style:'thin',color:{rgb:'C9A84C'}},left:{style:'thin',color:{rgb:'C9A84C'}},right:{style:'thin',color:{rgb:'C9A84C'}}}};}
  function S_PRICE_D(even){return{font:{sz:10,color:{rgb:'7A5C1E'},name:'Calibri'},fill:{fgColor:rowBg(even)},alignment:{...center2},border:bThin,numFmt:'#,##0.00'};}
  function S_VALUE_D(even){return{font:{sz:11,bold:true,color:{rgb:'4B2E6B'},name:'Calibri'},fill:{fgColor:even?{rgb:'F3EAFB'}:{rgb:'EADBF7'}},alignment:{...center2},border:{top:{style:'thin',color:{rgb:'6C3483'}},bottom:{style:'thin',color:{rgb:'6C3483'}},left:{style:'thin',color:{rgb:'6C3483'}},right:{style:'thin',color:{rgb:'6C3483'}}},numFmt:'#,##0.00'};}

  const S_TOT_LBL={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{...right2},border:bGold};
  const S_TOT_NUM={font:{bold:true,sz:12,color:{rgb:'000000'},name:'Calibri'},fill:{fgColor:{rgb:'FEF3CD'}},alignment:{...center2},border:bGold};
  const S_TOT_ORDER={font:{bold:true,sz:13,color:{rgb:'6B4E00'},name:'Calibri'},fill:{fgColor:{rgb:'F7DE8C'}},alignment:{...center2},border:bGold};
  const S_TOT_VALUE={font:{bold:true,sz:14,color:{rgb:'FFFFFF'},name:'Calibri'},fill:{fgColor:{rgb:'6C3483'}},alignment:{...center2},border:bPurple,numFmt:'#,##0.00'};

  let tM1=0,tM2=0,tM3=0,tNeed=0,tStock=0,tOrder=0,tValue=0;
  rowsData.forEach(r=>{tM1+=r.months[0]||0;tM2+=r.months[1]||0;tM3+=r.months[2]||0;tNeed+=Math.ceil(r.annualNeed);tStock+=r.stock;tOrder+=r.toOrder;tValue+=(r.value||0);});

  const today=new Date().toLocaleDateString('ar-EG');
  const rows=[];
  rows.push(['شيت الاحتياج السنوي للأصناف',...Array(totalCols).fill('')]);
  rows.push(['أشهر التحليل: '+mks.map(monthKeyLabel).join(' / '),...Array(totalCols-2).fill(''),'تاريخ الإصدار: '+today,'']);
  rows.push(['عدد الأصناف: '+rowsData.length,...Array(totalCols-2).fill(''),'مدة التغطية: '+ANNUAL_COVERAGE+' شهر','']);
  rows.push(Array(totalCols+1).fill(''));
  rows.push(['م','اسم الصنف',monthKeyLabel(mks[0]),monthKeyLabel(mks[1]),monthKeyLabel(mks[2]),'متوسط شهري','الاحتياج السنوي (12 شهر)','الرصيد الحالي','الكمية المطلوب توفيرها','سعر الوحدة (جنيه)','القيمة الإجمالية (جنيه)']);
  rowsData.forEach((r,i)=>{
    rows.push([i+1,r.name,r.months[0],r.months[1],r.months[2],Number(r.avg.toFixed(1)),Math.ceil(r.annualNeed),r.stock,r.toOrder,Number((r.price||0).toFixed(2)),Number((r.value||0).toFixed(2))]);
  });
  const totRow=5+rowsData.length;
  rows.push(['الإجمالي','','','','','',tNeed,tStock,tOrder,'',tValue]);

  const ws=XLSX.utils.aoa_to_sheet(rows);
  ws['!cols']=[{wch:5},{wch:34},{wch:14},{wch:14},{wch:14},{wch:13},{wch:20},{wch:14},{wch:22},{wch:16},{wch:20}];
  ws['!rows']=[{hpt:42},{hpt:20},{hpt:20},{hpt:6},{hpt:48},...rowsData.map(()=>({hpt:20})),{hpt:30}];
  ws['!merges']=[
    {s:{r:0,c:0},e:{r:0,c:totalCols}},
    {s:{r:1,c:0},e:{r:1,c:totalCols-2}},
    {s:{r:1,c:totalCols-1},e:{r:1,c:totalCols}},
    {s:{r:2,c:0},e:{r:2,c:totalCols-2}},
    {s:{r:2,c:totalCols-1},e:{r:2,c:totalCols}},
    {s:{r:3,c:0},e:{r:3,c:totalCols}},
    {s:{r:totRow,c:0},e:{r:totRow,c:5}},
  ];

  function sc(r,c,s){const a=CE(r,c);if(!ws[a])ws[a]={t:'s',v:''};ws[a].s=s;}

  for(let c=0;c<=totalCols;c++) sc(0,c,S_TITLE);
  for(let c=0;c<=totalCols;c++){sc(1,c,S_SUB);sc(2,c,S_SUB);}
  sc(1,0,S_SUBR);sc(2,0,S_SUBR);
  sc(1,totalCols-1,S_SUBL);sc(2,totalCols-1,S_SUBL);
  for(let c=0;c<=totalCols;c++) sc(3,c,{fill:{fgColor:{rgb:'0B1929'}},border:{}});

  sc(4,0,S_HDR_NUM);
  sc(4,1,S_HDR_NAME);
  sc(4,2,S_HDR_MONTH);sc(4,3,S_HDR_MONTH);sc(4,4,S_HDR_MONTH);
  sc(4,5,S_HDR_AVG);
  sc(4,6,S_HDR_NEED);
  sc(4,7,S_HDR_STOCK);
  sc(4,8,S_HDR_ORDER);
  sc(4,9,S_HDR_PRICE);
  sc(4,10,S_HDR_VALUE);

  rowsData.forEach((_,i)=>{
    const r=5+i;const even=i%2===0;
    sc(r,0,S_NUM(even));
    sc(r,1,S_NAME(even));
    sc(r,2,S_MONTH_D(even));sc(r,3,S_MONTH_D(even));sc(r,4,S_MONTH_D(even));
    sc(r,5,S_AVG_D(even));
    sc(r,6,S_NEED_D(even));
    sc(r,7,S_STOCK_D(even));
    sc(r,8,S_ORDER_D(even));
    sc(r,9,S_PRICE_D(even));
    sc(r,10,S_VALUE_D(even));
  });

  sc(totRow,0,S_TOT_LBL);sc(totRow,1,S_TOT_LBL);sc(totRow,2,S_TOT_LBL);sc(totRow,3,S_TOT_LBL);sc(totRow,4,S_TOT_LBL);sc(totRow,5,S_TOT_LBL);
  sc(totRow,6,S_TOT_NUM);
  sc(totRow,7,S_TOT_NUM);
  sc(totRow,8,S_TOT_ORDER);
  sc(totRow,9,S_TOT_NUM);
  sc(totRow,10,S_TOT_VALUE);

  ws['!autofilter']={ref:'A5:'+CE(4,totalCols)};
  ws['!views']=[{rightToLeft:true,showGridLines:false}];
  ws['!ref']='A1:'+CE(totRow,totalCols);
  ws['!pageSetup']={paperSize:8,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,horizontalDpi:300,verticalDpi:300};
  ws['!margins']={left:.4,right:.4,top:.7,bottom:.7,header:.3,footer:.3};
  ws['!headerFooter']={
    oddHeader:'&C&"Calibri,Bold"&14شيت الاحتياج السنوي للأصناف',
    oddFooter:'&R&"Calibri"&8إجمالي الكمية المطلوبة: '+tOrder+'   |   إجمالي القيمة: '+tValue.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' جنيه&C&"Calibri"&8صفحة &P من &N&L&8تاريخ الإصدار: &D'
  };
  ws['!printOptions']={gridLines:false,headings:false};

  XLSX.utils.book_append_sheet(wb,ws,'الاحتياج_السنوي');

  const wbo=XLSX.write(wb,{bookType:'xlsx',type:'binary',cellStyles:true});
  const buf=new ArrayBuffer(wbo.length);const view=new Uint8Array(buf);
  for(let i=0;i<wbo.length;i++)view[i]=wbo.charCodeAt(i)&0xFF;
  const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='الاحتياج_السنوي_للأصناف.xlsx';a.click();
  toast('✓ تم تصدير شيت الاحتياج السنوي بتنسيق احترافي','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT ITEM CARDS — 4 كروت بحجم ثابت في كل ورقة A4 ═══════════
// ═══════════════════════════════════════════════════════════════
function buildItemCardHtml(it){
  if(!it)return '<div class="ipc-card-wrap" style="visibility:hidden;"><div class="item-print-card"></div></div>'; // خانة فاضية (لملء آخر صفحة)
  const batches=(it.batches||[]).filter(b=>(b.qty||0)>0).slice().sort((a,b)=>(a.expiry||'9999').localeCompare(b.expiry||'9999'));
  const today=new Date().toISOString().split('T')[0];
  const totalQty=it.stock||0;
  const batchCount=batches.length;
  // ── تسمية صغيرة أعلى الكارت
  let html='<div class="ipc-card-label">💊 كرت تعريف دواء</div>';
  html+='<div class="item-print-card">';
  // ── رأس الكارت (اسم الصنف + بادچ الإجمالي)
  html+='<div class="ipc-head">';
  html+='<div class="ipc-head-right">';
  html+='<div class="ipc-name">'+it.name+'</div>';
  html+='<div class="ipc-unit">الوحدة: '+it.unit+' &middot; '+batchCount+' تشغيلة</div>';
  if(it.code)html+='<div class="ipc-unit" style="font-weight:900;color:#51408A;">كود الصنف: '+escHtml(it.code)+'</div>';
  html+='</div>';
  html+='<div class="ipc-badge-total">الإجمالي: '+totalQty+' '+it.unit+'</div>';
  html+='</div>';
  // ── جسم الكارت — جدول دايمًا (حتى لو تشغيلة واحدة)
  html+='<div class="ipc-body">';
  if(!batchCount){
    html+='<div class="ipc-empty">🗂 لا توجد تشغيلات مسجّلة</div>';
  }else{
    html+='<table><thead><tr><th>رقم التشغيلة</th><th>تاريخ الصلاحية</th><th>الكمية</th></tr></thead><tbody>';
    batches.slice(0,9).forEach(function(b){
      let rowClass='';
      let expiryCell=b.expiry?fmtDate(b.expiry):'—';
      if(b.expiry){
        if(b.expiry<today){rowClass='ipc-expired';expiryCell+=' ❌';}
        else{
          const dl=Math.round((new Date(b.expiry)-new Date(today))/(1000*60*60*24));
          if(dl<=90)rowClass='ipc-soon';
          else expiryCell='<span class="ipc-valid">'+expiryCell+' ✅</span>';
        }
      }
      html+='<tr class="'+rowClass+'"><td>'+(b.batch||'—')+'</td><td>'+expiryCell+'</td><td>'+b.qty+'</td></tr>';
    });
    if(batches.length>9){
      html+='<tr><td colspan="3" style="color:#aaa;font-size:8px;text-align:center;">+ '+(batches.length-9)+' تشغيلة أخرى</td></tr>';
    }
    html+='</tbody></table>';
  }
  html+='</div>';
  // ── فوتر
  const footDate=new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});
  html+='<div class="ipc-footer">نظام إدارة مخزون الأدوية &bull; '+footDate+'</div>';
  html+='</div>';
  return '<div class="ipc-card-wrap">'+html+'</div>';
}

function printItemCardsA4All(){
  const items=[...S.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  if(!items.length){toast('لا توجد أصناف للطباعة','error');return;}
  const pages=[];
  for(let i=0;i<items.length;i+=4){pages.push(items.slice(i,i+4));}
  const todayStr=new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});
  let html='';
  pages.forEach(function(pageItems,pi){
    const hdr='<div class="ipc-page-hdr">'
      +'<div class="ipc-page-hdr-meta"><div>تاريخ الطباعة: '+todayStr+'</div><div>صفحة '+(pi+1)+' / '+pages.length+'</div></div>'
      +'<div style="text-align:right;">'
        +'<div class="ipc-page-hdr-title">🧪 نظام إدارة مخزون الأدوية</div>'
        +'<div class="ipc-page-hdr-sub">كروت تعريف الأصناف الدوائية</div>'
      +'</div>'
      +'</div>';
    // الكروت في شبكة 2×2 — ارتفاع كل كارت 124mm، فراغ 5mm بين الصفين
    let inner='<div style="position:relative;width:100%;height:253mm;">';
    inner+='<div class="a4-cards-slot" style="top:0;right:0;">'+buildItemCardHtml(pageItems[0])+'</div>';
    inner+='<div class="a4-cards-slot" style="top:0;left:0;">'+buildItemCardHtml(pageItems[1]||null)+'</div>';
    inner+='<div class="a4-cards-slot" style="top:129mm;right:0;">'+buildItemCardHtml(pageItems[2]||null)+'</div>';
    inner+='<div class="a4-cards-slot" style="top:129mm;left:0;">'+buildItemCardHtml(pageItems[3]||null)+'</div>';
    inner+='</div>';
    html+='<div class="a4-page" style="padding:7mm 10mm;overflow:hidden;">'+hdr+inner+'</div>';
  });
  showA4PrintPreview(html);
}

function printSingleItemCard(id){
  const it=S.items.find(i=>String(i.id)===String(id));
  if(!it){toast('الصنف مش موجود','error');return;}
  const cardHtml=buildItemCardHtml(it);
  const html=`<div class="a4-page" style="padding:15mm;display:flex;align-items:center;justify-content:center;">
    <div style="width:93mm;height:130mm;">${cardHtml}</div>
  </div>`;
  showA4PrintPreview(html);
}

function printItemsInStock(){
  const inStock=S.items.filter(it=>(it.stock||0)>0);
  if(!inStock.length){toast('لا توجد أصناف برصيد متاح للطباعة','error');return;}
  const sorted=[...inStock].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  const COLS=3;            // أقصى عدد أعمدة جنب بعض في نفس الصفحة
  const ROWS_PER_COL=32;   // أقصى عدد أصناف في كل عمود قبل ما نحتاج صفحة تانية
  const ITEMS_PER_PAGE=COLS*ROWS_PER_COL;
  const pages=[];
  for(let i=0;i<sorted.length;i+=ITEMS_PER_PAGE){pages.push(sorted.slice(i,i+ITEMS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  let html='';
  pages.forEach(function(pageItems,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    // بنستخدم بس عدد الأعمدة اللي محتاجينه فعلاً، وبنوزّع الأصناف بالتساوي عليهم
    // عشان كل عمود يمتلئ ويمطط لآخر الصفحة (بدل ما يمتلي عمود ويسيب اللي بعده فاضي)
    const activeCols=Math.min(COLS,Math.max(1,Math.ceil(pageItems.length/ROWS_PER_COL)));
    const perCol=Math.ceil(pageItems.length/activeCols)||1;
    const columns=[];
    for(let c=0;c<activeCols;c++){columns.push(pageItems.slice(c*perCol,(c+1)*perCol));}
    const colsHtml=columns.map(function(colItems){
      const rows=colItems.map(function(it){
        return '<div class="a4-row"><div class="a4-name-cell">'+it.name+'</div><div class="a4-unit-cell">'+it.unit+'</div></div>';
      }).join('');
      return '<div class="a4-col-flex"><div class="a4-col-head"><div>اسم الصنف</div><div>الوحدة</div></div><div class="a4-col-body">'+rows+'</div></div>';
    }).join('');
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page a4-fill">';
    page+='<div class="a4-header">';
    page+='<div><h1>📋 شيت الأصناف المتوفرة بالصيدلية</h1>';
    page+='<div class="a4-sub">نظام صرف الأدوية | تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<div class="a4-multicol-wrap">'+colsHtml+'</div>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد الأصناف المتوفرة: '+sorted.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html);
}

function openAddItemModal(){
  document.getElementById('newItemName').value='';
  document.getElementById('newItemCode').value='';
  document.getElementById('newItemUnit').value='قرص';
  document.getElementById('newItemStock').value='0';
  document.getElementById('newItemNote').value='';
  document.getElementById('newItemPrice').value='0';
  document.getElementById('addItemModal').classList.add('open');
  setTimeout(()=>document.getElementById('newItemName').focus(),100);
}

function confirmAddItem(){
  const name=document.getElementById('newItemName').value.trim();
  const code=document.getElementById('newItemCode').value.trim();
  const unit=document.getElementById('newItemUnit').value.trim()||'قرص';
  const stock=parseFloat(document.getElementById('newItemStock').value)||0;
  const note=document.getElementById('newItemNote').value.trim();
  const price=parseFloat(document.getElementById('newItemPrice').value)||0;
  if(!name){toast('أدخل اسم الصنف','error');return;}
  if(S.items.find(i=>i.name===name)){toast('الصنف موجود مسبقاً','error');return;}
  if(code&&S.items.some(i=>String(i.code||'').trim()===code)){toast('كود الصنف مستخدم بالفعل','error');return;}
  const newItem={id:Date.now()+'_'+Math.random().toString(36).slice(2,8),name,code,unit,stock,note,price};
  S.items.push(newItem);
  // Add to current inventory month
  const cm=getMonthKey(S.date);
  if(!S.inventory[cm]){S.inventory[cm]={items:[],carriedFrom:''};}
  initInventoryMonth(cm);
  save();appendItemToCloud(newItem);renderItemsGrid();renderInventory();closeModal('addItemModal');
  toast(`✓ تمت إضافة "${name}"`,'success');
}

let editingItemId=null;
function openEditItemModal(id){
  const it=S.items.find(i=>String(i.id)===String(id));
  if(!it)return;
  editingItemId=id;
  document.getElementById('editItemId').value=id;
  document.getElementById('editItemName').value=it.name;
  document.getElementById('editItemCode').value=it.code||'';
  document.getElementById('editItemUnit').value=it.unit;
  document.getElementById('editItemStock').value=it.stock||0;
  document.getElementById('editItemNote').value=it.note||'';
  document.getElementById('editItemPrice').value=it.price||0;
  document.getElementById('editItemModal').classList.add('open');
}

function saveItemEdit(){
  const it=S.items.find(i=>String(i.id)===String(editingItemId));
  if(!it)return;
  const oldName=it.name;
  const name=document.getElementById('editItemName').value.trim();
  const code=document.getElementById('editItemCode').value.trim();
  const unit=document.getElementById('editItemUnit').value.trim();
  const newStock=parseFloat(document.getElementById('editItemStock').value)||0;
  const note=document.getElementById('editItemNote').value.trim();
  const price=parseFloat(document.getElementById('editItemPrice').value)||0;
  if(!name){toast('أدخل اسم الصنف','error');return;}
  if(code&&S.items.some(i=>i!==it&&String(i.code||'').trim()===code)){toast('كود الصنف مستخدم بالفعل','error');return;}

  // ── حساب المخزون الفعلي من الوارد واليوميات بدلاً من القيمة اليدوية ──
  // لو الاسم اتغيّر، حدّث كل الجرد واليوميات والوارد
  if(name!==oldName){
    Object.values(S.inventory).forEach(inv=>{
      inv.items.forEach(r=>{if(r.name===oldName)r.name=name;});
    });
    S.receipts.forEach(r=>{if(r.itemName===oldName)r.itemName=name;});
    Object.values(S.daily).forEach(dayArr=>{
      dayArr.forEach(row=>{
        if(row.items[oldName]!==undefined){
          row.items[name]=(row.items[name]||0)+row.items[oldName];
          delete row.items[oldName];
          if(row.itemCodes&&row.itemCodes[oldName]&&!row.itemCodes[name])row.itemCodes[name]=row.itemCodes[oldName];
          if(row.itemCodes)delete row.itemCodes[oldName];
        }
      });
    });
    Object.values(S.archive).forEach(dayArr=>{
      dayArr.forEach(row=>{
        if(row.items[oldName]!==undefined){
          row.items[name]=(row.items[name]||0)+row.items[oldName];
          delete row.items[oldName];
          if(row.itemCodes&&row.itemCodes[oldName]&&!row.itemCodes[name])row.itemCodes[name]=row.itemCodes[oldName];
          if(row.itemCodes)delete row.itemCodes[oldName];
        }
      });
    });
  }

  it.name=name;it.code=code;it.unit=unit;it.note=note;it.price=price;

  // ── تحديث opening في الجرد الحالي فقط إذا تغيّرت الكمية يدوياً ──
  // نحسب ما يجب أن يكون عليه المخزون = opening + كل الوارد - كل المنصرف
  // لو المستخدم غيّر الرقم يدوياً، نعدّل opening بحيث تكون النتيجة النهائية صحيحة
  const cm=getMonthKey(S.date);
  const inv=S.inventory[cm];
  if(inv){
    const invRow=inv.items.find(x=>x.name===name);
    if(invRow){
      // المخزون الحالي = opening + in - out
      // لو المستخدم عدّل stock يدوياً، نعدّل opening = newStock - in + out
      const computedStock=invRow.opening+invRow.in-invRow.out;
      if(newStock!==computedStock){
        // من غير Math.max(0): لو الرصيد المطلوب أقل من (وارد − منصرف) الشهر ده، رصيد أول المدة بيبقى بالسالب (تسوية) عشان الجرد يطابق الصنف
        invRow.opening=newStock-invRow.in+invRow.out;
        invRow.balance=invRow.opening+invRow.in-invRow.out;
      }
    }
  }
  it.stock=newStock;

  save();
  if(name!==oldName){
    // إعادة تسمية الصنف بتلمس اليومية والوارد بالكامل — نبعتهم كاملين للسحابة استثناءً
    pushDocToCloud('daily',['daily']);
    pushDocToCloud('receipts',['receipts']);
  }
  renderItemsGrid();renderInventory();closeModal('editItemModal');
  toast('تم حفظ التعديلات ✓','success');
}

function deleteItemConfirm(){
  if(!editingItemId)return;
  deleteItem(editingItemId);
  closeModal('editItemModal');
}

function deleteItem(id){
  const it=S.items.find(i=>String(i.id)===String(id));if(!it)return;
  if(!confirm(`حذف "${it.name}" من قائمة الأصناف؟\n\nسيتم إخفاء الصنف من قوائم الصرف والوارد الجديدة فقط، وستبقى كل سجلات الجرد (القديمة والحالية) وسجلات الوارد وبيانات اليوميات كما هي بدون أي تغيير.`))return;
  const name=it.name;
  S.items=S.items.filter(i=>String(i.id)!==String(id));
  save();renderItemsGrid();renderInventory();renderReceipts();
  toast(`تم حذف "${name}" من قائمة الأصناف — سجلات الجرد والوارد القديمة والحالية لم تتأثر`,'success');
}

// ═══════════════════════════════════════════════════════════════
// ══ BACKUP / RESTORE ══════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ══ FULL RECALCULATE (إعادة حساب شاملة) ══════════════════════
// ═══════════════════════════════════════════════════════════════
function recalculateAll(){
  if(!confirm('إعادة حساب شاملة لكل الكميات من اليوميات والوارد؟\nسيتم تصحيح أي تضارب في المخزون والجرد.'))return;

  // ── 1. لكل شهر جرد: إعادة حساب in من الوارد الفعلي ──
  Object.keys(S.inventory).forEach(mk=>{
    const inv=S.inventory[mk];
    // إعادة حساب in لكل صنف من الوارد
    const monthIn={};
    S.receipts.forEach(r=>{
      if(getMonthKey(r.date)===mk){
        monthIn[r.itemName]=(monthIn[r.itemName]||0)+r.qty;
      }
    });
    // إعادة حساب out من اليوميات (الحالية + المؤرشفة)
    const monthOut={};
    const allDaysSrcRecalc={...S.daily,...S.archive};
    Object.keys(allDaysSrcRecalc).filter(d=>d.startsWith(mk)).forEach(d=>{
      (allDaysSrcRecalc[d]||[]).forEach(pat=>{
        Object.entries(pat.items).forEach(([name,qty])=>{
          monthOut[name]=(monthOut[name]||0)+qty;
        });
      });
    });
    inv.items.forEach(r=>{
      r.in=monthIn[r.name]||0;
      r.out=monthOut[r.name]||0;
      r.balance=r.opening+r.in-r.out;
    });
  });

  // ── 2. إعادة حساب stock لكل صنف من الجرد ──
  const latestMk=Object.keys(S.inventory).sort().pop();
  const inv=latestMk?S.inventory[latestMk]:null;
  S.items.forEach(it=>{
    const row=inv?inv.items.find(r=>r.name===it.name):null;
    if(row){
      it.stock=Number(row.balance)||0;
    }else{
      // الصنف ده مش موجود في آخر شهر جرد (مثلاً اتضاف بعد إقفال الجرد) —
      // بنحسب رصيده من إجمالي الوارد ناقص إجمالي المصروف من كل السجلات بدل ما نسيبه زي ما هو غلط
      const totalIn=S.receipts.filter(r=>r.itemName===it.name).reduce((s,r)=>s+(r.qty||0),0);
      let totalOut=0;
      const allDaysAll={...S.daily,...S.archive};
      Object.values(allDaysAll).forEach(dayRows=>{
        (dayRows||[]).forEach(pat=>{
          totalOut+=(pat.items&&pat.items[it.name])||0;
        });
      });
      it.stock=totalIn-totalOut;
    }
  });

  // ── 3. تصحيح أي تضارب متراكم بين إجمالي الباتشات ورصيد الصنف الكلي ──
  // (لو مجموع التشغيلات أكبر من الرصيد الفعلي لأي سبب قديم، بنقصّه بالأقدم صلاحية أولاً
  //  عشان جدول الباتشات في كارت الصنف يفضل متوافق مع الرصيد الحقيقي دايماً)
  S.items.forEach(it=>{
    if(!it.batches||!it.batches.length)return;
    const totalBatches=it.batches.reduce((s,b)=>s+(b.qty||0),0);
    let excess=totalBatches-(it.stock||0);
    if(excess<=0)return;
    const sorted=it.batches.slice().sort((a,b)=>(b.expiry||'9999').localeCompare(a.expiry||'9999')); // الأبعد صلاحية الأول (أقل أولوية)
    for(let i=0;i<sorted.length&&excess>0;i++){
      const take=Math.min(sorted[i].qty||0,excess);
      sorted[i].qty-=take;
      excess-=take;
    }
    it.batches=it.batches.filter(b=>(b.qty||0)>0);
  });

  save();renderItemsGrid();renderInventory();renderReceipts();updateStats();
  toast('✓ تمت إعادة الحساب الشاملة وتصحيح جميع الكميات','success');
}

function updateBackupStats(){
  const data=JSON.stringify(S);
  const sizeKB=(data.length/1024).toFixed(1);
  document.getElementById('bk-stat-size').textContent=sizeKB+' KB';
  document.getElementById('bk-stat-items').textContent=S.items.length;
  document.getElementById('bk-stat-patients').textContent=S.patients.length;
  document.getElementById('bk-stat-days').textContent=Object.keys(S.daily).length;
}

// ═══════════════════════════════════════════════════════════════
// ══ تذكير دوري بعمل نسخة احتياطية (مفيد مع النقل اليدوي بين الأجهزة) ══
// ═══════════════════════════════════════════════════════════════
// عدّل الرقم ده لو عايز تغيّر كل قد إيه يفكرك (بالساعات)
const BACKUP_REMINDER_HOURS=2;
let _backupReminderSnoozeUntil=0;

function checkBackupReminder(){
  if(Date.now()<_backupReminderSnoozeUntil)return;
  let last=parseInt(localStorage.getItem('pharma_lastBackupExport')||'0',10);
  if(!last){
    // أول مرة يفتح فيها التطبيق — ابدأ العد من دلوقتي بدل ما نعتبره متأخر فورًا
    last=Date.now();
    try{localStorage.setItem('pharma_lastBackupExport',last.toString());}catch(e){}
  }
  const hoursSince=(Date.now()-last)/(1000*60*60);
  const banner=document.getElementById('backupReminderBanner');
  if(!banner)return;
  if(hoursSince>=BACKUP_REMINDER_HOURS){
    banner.style.display='flex';
  }
}

function snoozeBackupReminder(){
  hideBackupReminderBanner();
  _backupReminderSnoozeUntil=Date.now()+30*60*1000; // فكّرني تاني بعد نص ساعة
  toast('تمام، هفكّرك تاني بعد نص ساعة','success');
}

function hideBackupReminderBanner(){
  const banner=document.getElementById('backupReminderBanner');
  if(banner)banner.style.display='none';
}

setInterval(checkBackupReminder,5*60*1000); // افحص كل 5 دقايق
setTimeout(checkBackupReminder,3000); // وافحص بعد شوية من فتح التطبيق

function exportBackup(){
  const data=JSON.stringify(S,null,2);
  const blob=new Blob([data],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  const d=new Date();
  const stamp=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
    +'_'+String(d.getHours()).padStart(2,'0')+'-'+String(d.getMinutes()).padStart(2,'0');
  a.download=`pharmacy_backup_${stamp}.json`;
  a.click();
  try{localStorage.setItem('pharma_lastBackupExport',Date.now().toString());}catch(e){}
  hideBackupReminderBanner();
  toast('✓ تم تصدير النسخة الاحتياطية','success');
}

// مشاركة النسخة الاحتياطية مباشرة عبر واتساب (أو أي تطبيق تاني) باستخدام شاشة المشاركة
// الأصلية بتاعة الموبايل. واتساب مش بيسمح بإرسال تلقائي لرقم معيّن من غير تدخل المستخدم،
// فده أقرب حل ممكن: بضغطة واحدة تختار واتساب وتختار الشخص وتبعت.
async function shareBackupWhatsApp(){
  const data=JSON.stringify(S,null,2);
  const d=new Date();
  const stamp=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
    +'_'+String(d.getHours()).padStart(2,'0')+'-'+String(d.getMinutes()).padStart(2,'0');

  // بعض متصفحات الموبايل (خصوصًا كروم أندرويد) بترفض مشاركة ملفات .json تحديدًا
  // لأنها مش ضمن أنواع الملفات المسموح بمشاركتها عندها، فده كان سبب "تعذّرت المشاركة".
  // الحل: نشارك نفس المحتوى بامتداد .txt بدل .json — بيتقبل من كل التطبيقات بما فيها
  // واتساب، وبيترجع يشتغل عادي جدًا لو استوردته تاني في البرنامج (مش بيفحص الامتداد).
  const fileName=`pharmacy_backup_${stamp}.txt`;
  const blob=new Blob([data],{type:'text/plain'});
  const file=new File([blob],fileName,{type:'text/plain'});

  let shared=false;
  if(navigator.canShare && navigator.canShare({files:[file]})){
    try{
      await navigator.share({
        files:[file],
        title:'نسخة احتياطية — نظام صرف الأدوية',
        text:'نسخة احتياطية بتاريخ '+stamp
      });
      shared=true;
    }catch(err){
      if(err.name==='AbortError')return; // المستخدم لغى المشاركة بنفسه — من غير رسالة خطأ
      // أي خطأ تاني (حتى لو canShare قال آه) — هننزل على الخطة البديلة تحت من غير ما نوقف هنا
    }
  }

  if(shared){
    try{localStorage.setItem('pharma_lastBackupExport',Date.now().toString());}catch(e){}
    hideBackupReminderBanner();
    toast('✓ اختر واتساب من قائمة المشاركة وابعتها للرقم اللي عايزه','success');
    return;
  }

  // ── خطة بديلة: تنزيل الملف + فتح واتساب برسالة جاهزة (شغالة دايمًا حتى لو المشاركة المباشرة فشلت) ──
  exportBackup();
  toast('المشاركة المباشرة مش متاحة — تم تحميل الملف، ارفعه يدوي في واتساب اللي هيفتح دلوقتي','error');
  setTimeout(()=>{
    window.open('https://wa.me/?text='+encodeURIComponent('نسخة احتياطية من نظام صرف الأدوية بتاريخ '+stamp+' — من فضلك أرفق الملف اللي اتحمّل دلوقتي في نفس المحادثة'),'_blank');
  },600);
}

// نسخة احتياطية لبيانات المرضى بس (الاسم + الرقم القومي) — من غير اليوميات أو أي بيانات تانية.
// الملف ده بيترجع من نفس زرار "استرجاع" في صفحة حفظ واسترجاع البيانات، وبيستبدل المرضى بس.
function exportPatientsBackup(){
  if(!S.patients.length){toast('مفيش مرضى مسجلين عشان تاخد نسخة منهم','error');return;}
  const data=JSON.stringify({type:'patients-backup',exportedAt:new Date().toISOString(),patients:S.patients},null,2);
  const blob=new Blob([data],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  const d=new Date();
  const stamp=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
    +'_'+String(d.getHours()).padStart(2,'0')+'-'+String(d.getMinutes()).padStart(2,'0');
  a.download=`patients_backup_${stamp}.json`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  toast('✓ تم تصدير نسخة المرضى ('+S.patients.length+' مريض)','success');
}

function importBackup(input){
  const file=input.files[0];
  if(!file)return;
  const reader=new FileReader();
  reader.onload=(e)=>{
    try{
      const data=JSON.parse(e.target.result);
      const onlyPatients=data.type==='patients-backup';
      if(!confirm(onlyPatients?('هل أنت متأكد من استرجاع بيانات المرضى ('+(data.patients||[]).length+' مريض)؟\nسيتم استبدال بيانات المرضى الحالية فقط — اليوميات وباقي البيانات لن تتأثر.'):'هل أنت متأكد من استرجاع هذه البيانات؟\nسيتم استبدال جميع البيانات الحالية.'))return;
      if(data.items)S.items=data.items;
      if(data.nextId)S.nextId=data.nextId;
      if(data.patients)S.patients=data.patients;
      if(data.daily)S.daily=data.daily;
      if(data.archive)S.archive=data.archive;
      if(data.receipts)S.receipts=data.receipts;
      if(data.inventory)S.inventory=data.inventory;
      if(data.archiveInventory)S.archiveInventory=data.archiveInventory;
      if(data.activeInvMonth)S.activeInvMonth=data.activeInvMonth;
      save();
      pushDocToCloud('daily',['daily']); // استرجاع كامل مقصود — لازم يكتب فوق اليومية في السحابة كمان
      pushDocToCloud('receipts',['receipts']); // ونفس الكلام على الوارد
      renderItemsGrid();renderDaily();renderArchive();renderReceipts();renderInventory();updateStats();updateBackupStats();renderPatientsDB();
      toast('✓ تم استرجاع البيانات بنجاح','success');
    }catch(err){
      toast('ملف غير صالح أو تالف','error');
    }
  };
  reader.readAsText(file);
  input.value='';
}

// ═══════════════════════════════════════════════════════════════
// ══ PATIENTS DATABASE ═════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
let editingPatientIdx=-1;

// خلية القرارات في جدول المرضى: كل القرارات (الأحدث فوق)
function decCellHtml(p,field){
  const l=_decisionsOf(p).slice().reverse();
  if(!l.length)return '<span style="color:var(--text3)">—</span>';
  return l.map(d=>'<div>'+((field==='no'?escHtml(d.no):escHtml(d.date))||'<span style="color:var(--text3)">—</span>')+'</div>').join('');
}
let patientDBPage=0;
const PATDB_PAGE_SIZE=50;
let _patDbTimer=null;
function onPatientDBSearch(){clearTimeout(_patDbTimer);_patDbTimer=setTimeout(function(){patientDBPage=0;renderPatientsDB();},250);}
function patientDBGoPage(n){patientDBPage=n;renderPatientsDB();const el=document.getElementById('patientDBBody');if(el)el.closest('.card')?.scrollIntoView({block:'start'});}
// فهرس واحد (مرور واحد على كل الصفوف) بدل البحث في كل الأيام لكل مريض
function buildPatientDaysIndex(){
  const byId=new Map(),byName=new Map();
  const add=(m,k,d)=>{if(!k)return;let st=m.get(k);if(!st){st=new Set();m.set(k,st);}st.add(d);};
  const days=new Set([...Object.keys(S.daily||{}),...Object.keys(S.archive||{})]);
  days.forEach(function(d){
    const arr=(S.archive&&S.archive[d])||(S.daily&&S.daily[d])||[];
    for(let k=0;k<arr.length;k++){const r=arr[k];add(byId,r.patientId,d);add(byName,r.patientName,d);}
  });
  return {byId,byName};
}
function countPatientDays(p,idx){
  const out=new Set();
  if(p.id){const a=idx.byId.get(p.id);if(a)a.forEach(d=>out.add(d));}
  const b=idx.byName.get(p.name);if(b)b.forEach(d=>out.add(d));
  if(Array.isArray(p.oldNames))p.oldNames.forEach(function(n){const c=idx.byName.get(n);if(c)c.forEach(d=>out.add(d));});
  return out.size;
}
function renderPatientsDB(){
  const q=(document.getElementById('patientDBSearch')?.value||'').trim();
  const filtered=q
    ?S.patients.filter(p=>p.name.includes(q)||(p.id&&p.id.includes(q)))
    :S.patients;

  const withId=S.patients.filter(p=>p.id).length;
  document.getElementById('db-stat-total').textContent=S.patients.length;
  document.getElementById('db-stat-id').textContent=withId;
  document.getElementById('db-stat-days').textContent=Object.keys(S.daily).length;

  const tb=document.getElementById('patientDBBody');
  let pager=document.getElementById('patientDBPager');
  if(!pager){pager=document.createElement('div');pager.id='patientDBPager';pager.className='db-pager';tb.closest('table').parentElement.appendChild(pager);}
  if(!filtered.length){
    tb.innerHTML=`<tr><td colspan="7"><div class="empty-state"><div class="empty-state-icon">👥</div><div style="font-size:14px;">${q?'لا توجد نتائج':'لا يوجد مرضى مسجلون بعد'}</div></div></td></tr>`;
    pager.innerHTML='';
    return;
  }
  const totalPages=Math.max(1,Math.ceil(filtered.length/PATDB_PAGE_SIZE));
  if(patientDBPage>=totalPages)patientDBPage=totalPages-1;
  if(patientDBPage<0)patientDBPage=0;
  const start=patientDBPage*PATDB_PAGE_SIZE;
  const pageRows=filtered.slice(start,start+PATDB_PAGE_SIZE);
  const idx=buildPatientDaysIndex();

  tb.innerHTML=pageRows.map((p,k)=>{
    const i=start+k;
    const realIdx=q?S.patients.indexOf(p):i;
    const days=countPatientDays(p,idx);
    const hlQ=q?hl(p.name,q):p.name;
    const hlId=q&&p.id?hl(p.id,q):p.id||'<span style="color:var(--text3)">—</span>';
    return `<tr>
      <td>${i+1}</td>
      <td><strong>${hlQ}</strong></td>
      <td style="font-family:monospace;font-size:13px;">${hlId}</td>
      <td>${decCellHtml(p,'no')}</td>
      <td style="font-family:monospace;font-size:13px;">${decCellHtml(p,'date')}</td>
      <td style="text-align:center;"><span class="qty-badge${days?'':' zero'}">${days||'—'}</span></td>
      <td style="text-align:center;">
        <button class="btn btn-sm btn-primary" onclick="openPatientReport(${realIdx})" title="تقرير أيام الصرف">📋 تقرير</button>
        <button class="btn btn-sm btn-outline" onclick="openPatientMonthInvoice(${realIdx})" title="فاتورة موحدة بشهور محددة">🧾 فاتورة بشهور</button>
        <button class="btn btn-sm btn-warn" onclick="openEditPatientDB(${realIdx})" title="تعديل">✏ تعديل</button>
        <button class="btn btn-sm btn-danger" onclick="deletePatientDBIdx(${realIdx})" title="حذف">✕</button>
      </td>
    </tr>`;
  }).join('');

  if(totalPages>1){
    const from=start+1,to=Math.min(start+PATDB_PAGE_SIZE,filtered.length);
    pager.innerHTML=`<button class="btn btn-sm btn-outline" ${patientDBPage===0?'disabled':''} onclick="patientDBGoPage(${patientDBPage-1})">→ السابق</button>`
      +`<span class="db-pager-info">${from}–${to} من ${filtered.length} · صفحة ${patientDBPage+1} / ${totalPages}</span>`
      +`<button class="btn btn-sm btn-outline" ${patientDBPage>=totalPages-1?'disabled':''} onclick="patientDBGoPage(${patientDBPage+1})">التالي ←</button>`;
  }else pager.innerHTML=`<span class="db-pager-info">${filtered.length} مريض</span>`;
}

// ═══════════════════════════════════════════════════════════════
// ══ PATIENT FULL DISPENSING REPORT ═══════════════════════════════
// ═══════════════════════════════════════════════════════════════
let patientReportData=[];
function getPatientHistory(p){
  const dateSet=new Set([...Object.keys(S.daily),...Object.keys(S.archive)]);
  const rows=[];
  dateSet.forEach(d=>{
    const source=S.archive[d]||S.daily[d]||[];
    source.forEach(r=>{
      const match=rowMatchesPatient(r,p);
      if(match)rows.push({date:d,items:r.items||{}});
    });
  });
  rows.sort((a,b)=>a.date<b.date?1:(a.date>b.date?-1:0));
  return rows;
}
function openPatientReport(idx){
  const p=S.patients[idx];
  if(!p)return;
  patientReportData=getPatientHistory(p);
  document.getElementById('patientReportTitle').textContent='📋 تقرير صرف — '+p.name;
  document.getElementById('patientReportSubtitle').textContent=p.id?('الرقم القومي: '+p.id):'بدون رقم قومي مسجل';

  const totalDays=patientReportData.length;
  let totalUnits=0;const itemTotals={};
  patientReportData.forEach(row=>{
    Object.entries(row.items).forEach(([n,q])=>{totalUnits+=q;itemTotals[n]=(itemTotals[n]||0)+q;});
  });
  const summaryEl=document.getElementById('patientReportSummary');
  if(!totalDays){
    summaryEl.innerHTML=`<div class="empty-state"><div class="empty-state-icon">📋</div><div style="font-size:14px;">لا يوجد سجل صرف لهذا المريض بعد</div></div>`;
    document.getElementById('patientReportList').innerHTML='';
    document.getElementById('patientReportModal').classList.add('open');
    return;
  }
  const itemChips=Object.entries(itemTotals).map(([n,q])=>`<span class="qty-badge" style="margin:2px 4px;">${n}: ${q}</span>`).join('');
  summaryEl.innerHTML=`
    <div class="stats-band" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px;">
      <div class="stat-card"><div class="stat-icon teal">📅</div><div><div class="stat-num">${totalDays}</div><div class="stat-label">عدد أيام الصرف</div></div></div>
      <div class="stat-card"><div class="stat-icon gold">💊</div><div><div class="stat-num">${totalUnits}</div><div class="stat-label">إجمالي الوحدات المصروفة</div></div></div>
    </div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:4px;font-weight:700;">إجمالي كل صنف:</div>
    <div style="margin-bottom:10px;">${itemChips}</div>`;

  const listEl=document.getElementById('patientReportList');
  listEl.innerHTML=`<div style="font-size:13px;color:var(--text2);margin-bottom:8px;font-weight:700;">تفاصيل كل يوم:</div>
  <div style="display:flex;flex-direction:column;gap:8px;">
  ${patientReportData.map(row=>{
    const itemsStr=Object.entries(row.items).map(([n,q])=>`<span class="qty-badge" style="margin:2px 4px 2px 0;">${n}: ${q}</span>`).join('')||'<span style="color:var(--text3);">لا توجد أصناف</span>';
    return `<div style="border:1px solid var(--border);border-radius:var(--radius2);padding:10px 12px;">
      <div style="font-weight:700;color:var(--navy);margin-bottom:6px;">📅 ${fmtDate(row.date)} <span style="font-size:11px;color:var(--text3);font-weight:400;">(${row.date})</span></div>
      <div>${itemsStr}</div>
    </div>`;
  }).join('')}
  </div>`;
  document.getElementById('patientReportModal').classList.add('open');
}
// ═══════════════════════════════════════════════════════════════
// ══ فاتورة مريض واحد موحّدة بعدة شهور مختارة ═══════════════════
// ═══════════════════════════════════════════════════════════════
let patientInvoiceIdx=-1;
let patientInvoiceMonths=[];

function openPatientMonthInvoice(idx){
  const p=S.patients[idx];
  if(!p)return;
  patientInvoiceIdx=idx;
  const cm=getMonthKey(S.date||new Date().toISOString().split('T')[0]);
  patientInvoiceMonths=[shiftMonthKey(cm,-2),shiftMonthKey(cm,-1),cm];
  document.getElementById('pmiPatientName').textContent=p.name;
  document.getElementById('pmiPatientId').textContent=p.id?('الرقم القومي: '+p.id):'بدون رقم قومي مسجل';
  renderPatientInvoiceMonthPickers();
  document.getElementById('patientMonthInvoiceModal').classList.add('open');
}

function renderPatientInvoiceMonthPickers(){
  const wrap=document.getElementById('pmiMonthsList');
  wrap.innerHTML=patientInvoiceMonths.map(function(mk,i){
    return '<div style="display:flex;gap:6px;align-items:center;">'
      +'<input type="month" class="form-input" value="'+(mk||'')+'" onchange="onPatientInvoiceMonthChange('+i+',this.value)" style="flex:1;">'
      +(patientInvoiceMonths.length>1?'<button class="btn btn-sm btn-danger" onclick="removePatientInvoiceMonthField('+i+')" title="حذف الشهر">✕</button>':'')
      +'</div>';
  }).join('');
}
// بتضيف حقل شهر جديد لو عايز تجمع أكتر من 3 شهور
function addPatientInvoiceMonthField(){
  patientInvoiceMonths.push('');
  renderPatientInvoiceMonthPickers();
}
// بتشيل شهر من القائمة لو عايز أقل من 3
function removePatientInvoiceMonthField(i){
  if(patientInvoiceMonths.length<=1)return;
  patientInvoiceMonths.splice(i,1);
  renderPatientInvoiceMonthPickers();
}
function onPatientInvoiceMonthChange(i,val){
  patientInvoiceMonths[i]=val;
}

// بتجمع صرف المريض في الشهور المختارة في فاتورة واحدة — كل شهر بقسم وجدول منفصل
function generatePatientMonthInvoicePrint(){
  const p=S.patients[patientInvoiceIdx];
  if(!p){toast('تعذر إيجاد بيانات المريض','error');return;}
  const chosen=[...new Set(patientInvoiceMonths.filter(Boolean))].sort();
  if(!chosen.length){toast('اختار شهر واحد على الأقل','error');return;}
  const history=getPatientHistory(p); // كل سجل المريض من اليومية الحالية + الأرشيف
  const matched=history.filter(row=>chosen.includes(getMonthKey(row.date)));
  if(!matched.length){toast('لا يوجد صرف لهذا المريض في الشهور المختارة','error');return;}
  const byMonth={};
  matched.forEach(row=>{
    const mk=getMonthKey(row.date);
    if(!byMonth[mk])byMonth[mk]={};
    Object.entries(row.items||{}).forEach(([n,q])=>{byMonth[mk][n]=(byMonth[mk][n]||0)+(q||0);});
  });
  const monthsData=chosen.filter(mk=>byMonth[mk]).map(mk=>({monthKey:mk,items:byMonth[mk]}));
  const html=buildPatientMultiMonthReceiptHtml(p.name,p.id||'',monthsData);
  showA4PrintPreview(html);
  closeModal('patientMonthInvoiceModal');
  toast('✓ تم تجهيز الفاتورة — كل شهر بقسم لوحده','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ فواتير كل المرضى موحّدة لعدة شهور مختارة (طباعة جماعية) ═════
// ═══════════════════════════════════════════════════════════════
let allPatientsInvoiceMonths=[];

function openAllPatientsMonthInvoiceModal(){
  const cm=getMonthKey(S.date||new Date().toISOString().split('T')[0]);
  allPatientsInvoiceMonths=[shiftMonthKey(cm,-2),shiftMonthKey(cm,-1),cm];
  renderAllPatientsInvoiceMonthPickers();
  document.getElementById('allPatientsMonthInvoiceModal').classList.add('open');
}

function renderAllPatientsInvoiceMonthPickers(){
  const wrap=document.getElementById('apmiMonthsList');
  wrap.innerHTML=allPatientsInvoiceMonths.map(function(mk,i){
    return '<div style="display:flex;gap:6px;align-items:center;">'
      +'<input type="month" class="form-input" value="'+(mk||'')+'" onchange="onAllPatientsInvoiceMonthChange('+i+',this.value)" style="flex:1;">'
      +(allPatientsInvoiceMonths.length>1?'<button class="btn btn-sm btn-danger" onclick="removeAllPatientsInvoiceMonthField('+i+')" title="حذف الشهر">✕</button>':'')
      +'</div>';
  }).join('');
}
// بتضيف حقل شهر جديد لو عايز تجمع أكتر من 3 شهور
function addAllPatientsInvoiceMonthField(){
  allPatientsInvoiceMonths.push('');
  renderAllPatientsInvoiceMonthPickers();
}
// بتشيل شهر من القائمة لو عايز أقل شهور
function removeAllPatientsInvoiceMonthField(i){
  if(allPatientsInvoiceMonths.length<=1)return;
  allPatientsInvoiceMonths.splice(i,1);
  renderAllPatientsInvoiceMonthPickers();
}
function onAllPatientsInvoiceMonthChange(i,val){
  allPatientsInvoiceMonths[i]=val;
}

// بتجمع فواتير كل المرضى في الشهور المختارة — كل مريض بفاتورة واحدة، وكل شهر بقسم منفصل جواها — وتطبعهم كلهم مرة واحدة
function generateAllPatientsMonthInvoicesPrint(){
  const chosen=[...new Set(allPatientsInvoiceMonths.filter(Boolean))].sort();
  if(!chosen.length){toast('اختار شهر واحد على الأقل','error');return;}
  const allDaysSource={...S.daily,...S.archive};
  const groups={}; // key -> {patientName, patientId, byMonth:{mk:{item:qty}}}
  Object.keys(allDaysSource).forEach(function(day){
    const mk=getMonthKey(day);
    if(!chosen.includes(mk))return;
    (allDaysSource[day]||[]).forEach(function(row){
      const key=row.patientId?('id:'+row.patientId):('name:'+row.patientName);
      if(!groups[key])groups[key]={patientName:row.patientName,patientId:row.patientId||'',byMonth:{}};
      if(!groups[key].byMonth[mk])groups[key].byMonth[mk]={};
      Object.entries(row.items||{}).forEach(function([n,q]){
        groups[key].byMonth[mk][n]=(groups[key].byMonth[mk][n]||0)+(q||0);
      });
    });
  });
  const mergedList=Object.values(groups).sort((a,b)=>a.patientName.localeCompare(b.patientName,'ar'));
  if(!mergedList.length){toast('لا يوجد أي صرف مسجل في الشهور المختارة','error');return;}
  const html=mergedList.map(function(g){
    const monthsData=chosen.filter(mk=>g.byMonth[mk]).map(mk=>({monthKey:mk,items:g.byMonth[mk]}));
    return buildPatientMultiMonthReceiptHtml(g.patientName,g.patientId,monthsData);
  }).join('');
  showA4PrintPreview(html);
  closeModal('allPatientsMonthInvoiceModal');
  toast('✓ تم تجهيز '+mergedList.length+' فاتورة — كل شهر بقسم لوحده','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ فواتير المرضى حسب القرار ═══════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// بتجمع صرف كل (مريض + رقم قرار) من اليومية الحالية والأرشيف في فاتورة واحدة، وبتفلتر بشهر تاريخ القرار.
function buildDecisionGroups(){
  const src={...S.daily,...S.archive}; // الأرشيف بيغطي نفس اليوم لو متكرر (زي باقي الفواتير)
  const groups={};
  Object.keys(src).sort().forEach(function(day){
    const mk=getMonthKey(day);
    (src[day]||[]).forEach(function(row){
      const no=(row.decisionNo||'').trim();const dd=row.decisionDate||'';
      if(!no&&!dd)return;
      const pk=row.patientId?('id:'+row.patientId):('name:'+row.patientName);
      const key=pk+'|'+(no?('no:'+normDecisionNo(no)):('date:'+dd));
      if(!groups[key])groups[key]={patientName:row.patientName,patientId:row.patientId||'',decisionNo:no,decisionDate:'',byMonth:{}};
      const g=groups[key];
      if(!g.decisionDate&&dd)g.decisionDate=dd;
      if(!g.byMonth[mk])g.byMonth[mk]={};
      Object.entries(row.items||{}).forEach(function([n,q]){g.byMonth[mk][n]=(g.byMonth[mk][n]||0)+(q||0);});
    });
  });
  return Object.values(groups).filter(g=>g.decisionDate);
}
function decisionSortKey(dd){const i=decisionMonthIdx(dd);return i===null?0:i;}
function openDecisionInvoiceModal(){
  const groups=buildDecisionGroups();
  if(!groups.length){toast('لا توجد قرارات مسجلة — أدخل رقم/تاريخ القرار في صفحة إدخال البيانات الأول','error');return;}
  const counts={};
  groups.forEach(g=>{counts[g.decisionDate]=(counts[g.decisionDate]||0)+1;});
  const sel=document.getElementById('decInvMonthSel');
  sel.innerHTML=Object.keys(counts).sort((a,b)=>decisionSortKey(a)-decisionSortKey(b)).map(dd=>'<option value="'+dd+'">'+dd+' — '+counts[dd]+' قرار</option>').join('');
  document.getElementById('decInvShowNo').checked=false;
  document.getElementById('decisionInvoiceModal').classList.add('open');
}
function generateDecisionInvoicesPrint(){
  const dd=document.getElementById('decInvMonthSel').value;
  if(!dd){toast('اختار شهر القرار','error');return;}
  const showNo=document.getElementById('decInvShowNo').checked;
  const list=buildDecisionGroups().filter(g=>g.decisionDate===dd).sort((a,b)=>a.patientName.localeCompare(b.patientName,'ar'));
  if(!list.length){toast('لا توجد قرارات بتاريخ '+dd,'error');return;}
  const html=list.map(function(g){
    const monthsData=Object.keys(g.byMonth).sort().map(mk=>({monthKey:mk,items:g.byMonth[mk]}));
    const opts=showNo?{title:'فاتورة صرف على قرار',extraRows:[['رقم القرار:',escHtml(g.decisionNo)||'\u2014'],['تاريخ القرار:',g.decisionDate]]}:{title:'فاتورة صرف على قرار'};
    return buildPatientMultiMonthReceiptHtml(g.patientName,g.patientId,monthsData,opts);
  }).join('');
  showA4PrintPreview(html);
  closeModal('decisionInvoiceModal');
  toast('✓ تم تجهيز '+list.length+' فاتورة لقرارات '+dd,'success');
}

function exportPatientReportExcel(){
  if(!patientReportData.length){toast('لا توجد بيانات لتصديرها','error');return;}
  const titleEl=document.getElementById('patientReportTitle').textContent;
  const allItems=[];patientReportData.forEach(row=>Object.keys(row.items).forEach(n=>{if(!allItems.includes(n))allItems.push(n);}));
  const rows=[[titleEl],['التاريخ',...allItems,'الإجمالي']];
  patientReportData.forEach(row=>{
    let tot=0;const vals=allItems.map(n=>{const q=row.items[n]||0;tot+=q;return q||'';});
    rows.push([fmtDate(row.date),...vals,tot]);
  });
  const ws=XLSX.utils.aoa_to_sheet(rows);
  const wb=XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb,ws,'تقرير المريض');
  XLSX.writeFile(wb,'تقرير_صرف_مريض.xlsx');
}

function addDbEditDecisionRow(d){
  d=d||{no:'',date:'',at:''};
  const wrap=document.getElementById('dbEditDecList');
  const row=document.createElement('div');
  row.className='db-dec-row';row.style.cssText='display:flex;gap:6px;margin-bottom:6px;align-items:center;';
  row.dataset.no0=d.no||'';row.dataset.date0=d.date||'';row.dataset.at=d.at||'';
  row.innerHTML='<input class="form-input db-dec-no" placeholder="رقم القرار" autocomplete="off" value="'+escHtml(d.no||'')+'" style="flex:1;">'
    +'<input class="form-input db-dec-date" placeholder="mm/yy" maxlength="5" inputmode="numeric" autocomplete="off" dir="ltr" value="'+escHtml(d.date||'')+'" oninput="onDecisionDateInput(this)" style="width:100px;text-align:right;">'
    +'<button type="button" class="btn btn-sm btn-danger" title="حذف القرار ده" onclick="this.parentElement.remove()">✕</button>';
  wrap.appendChild(row);
}
function renderDbEditDecisions(list){
  document.getElementById('dbEditDecList').innerHTML='';
  list.forEach(d=>addDbEditDecisionRow(d));
  if(!list.length)addDbEditDecisionRow();
}
function openEditPatientDB(idx){
  editingPatientIdx=idx;
  const p=S.patients[idx];
  document.getElementById('dbEditName').value=p.name;
  document.getElementById('dbEditId').value=p.id||'';
  renderDbEditDecisions(_decisionsOf(p));
  document.getElementById('editPatientDBModal').classList.add('open');
}

function savePatientDB(){
  if(editingPatientIdx<0)return;
  const name=document.getElementById('dbEditName').value.trim();
  const id=document.getElementById('dbEditId').value.trim();
  if(!name){toast('أدخل اسم المريض','error');return;}
  const oldName=S.patients[editingPatientIdx].name;
  const oldId=S.patients[editingPatientIdx].id;
  // القرارات: بنجمعها من الصفوف (القديم بيفضل زي ما هو، والجديد بيتضاف في الآخر)
  const decList=[];const today=todayISO();
  let badDate=false;
  document.querySelectorAll('#dbEditDecList .db-dec-row').forEach(function(row){
    const no=row.querySelector('.db-dec-no').value.trim();
    const dt=normDecisionDate(row.querySelector('.db-dec-date').value);
    if(dt===null){badDate=true;row.querySelector('.db-dec-date').style.border='2px solid var(--crimson)';return;}
    if(!no){return;}
    const unchanged=(no===row.dataset.no0&&dt===row.dataset.date0);
    const k=normDecisionNo(no);
    const ex=decList.find(x=>normDecisionNo(x.no)===k);
    const entry={no:no,date:dt,at:unchanged?(row.dataset.at||''):today};
    if(ex){ex.date=entry.date||ex.date;ex.at=entry.at||ex.at;}else decList.push(entry);
  });
  if(badDate){toast('تاريخ القرار لازم يكون بصيغة mm/yy — مثال: 03/26','error');return;}
  const oldRec=S.patients[editingPatientIdx];
  const newRec={...oldRec,name,id}; // بنحافظ على أي بيانات تانية على المريض
  if(name!==oldRec.name){newRec.oldNames=Array.isArray(oldRec.oldNames)?oldRec.oldNames.slice():[];if(!newRec.oldNames.includes(oldRec.name))newRec.oldNames.push(oldRec.name);}
  _mirrorDecisions(newRec,decList.map(d=>({...d,at:d.at||today})));
  S.patients[editingPatientIdx]=newRec;
  // Update references in daily + archive
  Object.values(S.daily).forEach(dayArr=>{
    dayArr.forEach(r=>{
      if(r.patientName===oldName)r.patientName=name;
      if(oldId&&r.patientId===oldId)r.patientId=id;
    });
  });
  Object.values(S.archive).forEach(dayArr=>{
    dayArr.forEach(r=>{
      if(r.patientName===oldName)r.patientName=name;
      if(oldId&&r.patientId===oldId)r.patientId=id;
    });
  });
  save();pushDocToCloud('daily',['daily']);renderPatientsDB();closeModal('editPatientDBModal');
  toast('تم حفظ بيانات المريض ✓','success');
}

function deletePatientDB(){
  if(editingPatientIdx<0)return;
  deletePatientDBIdx(editingPatientIdx);
  closeModal('editPatientDBModal');
}

function deletePatientDBIdx(idx){
  const p=S.patients[idx];
  if(!confirm(`حذف "${p.name}" من قاعدة البيانات؟\nلن يتأثر تاريخ الصرف السابق.`))return;
  S.patients.splice(idx,1);
  save();renderPatientsDB();
  toast(`تم حذف "${p.name}" من قاعدة البيانات`,'success');
}

// ═══════════════════════════════════════════════════════════════
// ══ HELPERS ═══════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// استرجاع بيانات المرضى من ملف نسخة احتياطية (ملف المرضى، أو نسخة كاملة فيها مرضى) — بيلمس المرضى بس
let _pendingPatientsRestore=null;
function todayISO(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
// ═══ قرارات المريض ═══
// المريض ممكن يبقى له أكتر من قرار: patient.decisions=[{no,date,at}] — القرار الأحدث في آخر القايمة هو "الحالي"،
// وبيتنسخ في decisionNo/decisionDate/decisionAt عشان العرض والنسخ الاحتياطية القديمة. أي قرار جديد بيتضاف من غير ما يلغي القديم.
function _decisionsOf(p){
  const out=[];
  if(!p||typeof p!=='object')return out;
  const isoRe=/^\d{4}-\d{2}-\d{2}$/;
  (Array.isArray(p.decisions)?p.decisions:[]).forEach(function(d){
    const no=String(d&&d.no!=null?d.no:'').trim();if(!no)return;
    let dt=normDecisionDate(d.date);if(dt===null)dt='';
    const at=isoRe.test(String(d.at||''))?String(d.at):'';
    const k=normDecisionNo(no);const ex=out.find(x=>normDecisionNo(x.no)===k);
    if(ex){if(dt)ex.date=dt;if(at)ex.at=at;}else out.push({no:no,date:dt,at:at});
  });
  const lno=String(p.decisionNo==null?'':p.decisionNo).trim();
  if(lno&&!out.some(x=>normDecisionNo(x.no)===normDecisionNo(lno))){
    let dt=normDecisionDate(p.decisionDate);if(dt===null)dt='';
    out.push({no:lno,date:dt,at:isoRe.test(String(p.decisionAt||''))?String(p.decisionAt):''});
  }
  return out;
}
function _mirrorDecisions(p,list){
  list=(list||[]).filter(d=>d&&d.no);
  if(!list.length){delete p.decisions;delete p.decisionNo;delete p.decisionDate;delete p.decisionAt;return;}
  p.decisions=list.map(d=>({no:d.no,date:d.date||'',at:d.at||''}));
  const last=list[list.length-1];
  p.decisionNo=last.no;
  if(last.date)p.decisionDate=last.date;else delete p.decisionDate;
  const maxAt=list.reduce((m,d)=>(d.at&&d.at>m?d.at:m),'');
  if(maxAt)p.decisionAt=maxAt;else delete p.decisionAt;
}
// بتضيف قرار لقايمة: نفس الرقم = تحديث تاريخه، رقم جديد = إضافة (بترتيب التاريخ، ومن غير تاريخ في الآخر). بترجع {status:'added'|'updated'|'same',oldDate}
function _insertDecisionOrdered(list,d){
  const k=normDecisionNo(d.no);
  const ex=list.find(x=>normDecisionNo(x.no)===k);
  if(ex){
    if(d.date&&d.date!==ex.date){const old=ex.date;ex.date=d.date;if(d.at)ex.at=d.at;return {status:'updated',oldDate:old};}
    return {status:'same'};
  }
  const idx=decisionMonthIdx(d.date);
  let pos=list.length;
  if(idx!==null){for(let j=0;j<list.length;j++){const jx=decisionMonthIdx(list[j].date);if(jx!==null&&jx>idx){pos=j;break;}}}
  list.splice(pos,0,{no:d.no,date:d.date||'',at:d.at||''});
  return {status:'added'};
}
// بتسجّل قرار على سجل المريض من غير ما تمسح قراراته القديمة. moveToEnd = القرار ده بقى هو الحالي (استخدمناه في صرف)
function registerPatientDecision(rec,no,date,moveToEnd){
  no=String(no==null?'':no).trim();
  if(!rec||!no)return 'none';
  let dt=normDecisionDate(date);if(dt===null)dt='';
  const list=_decisionsOf(rec);const today=todayISO();
  const k=normDecisionNo(no);
  const i=list.findIndex(x=>normDecisionNo(x.no)===k);
  let st='same';
  if(i>=0){
    const x=list[i];
    if(dt&&dt!==x.date){x.date=dt;x.at=today;st='updated';}
    if(moveToEnd&&i<list.length-1){list.splice(i,1);list.push(x);x.at=today;if(st==='same')st='moved';}
  }else{
    const d={no:no,date:dt,at:today};
    if(moveToEnd)list.push(d);else _insertDecisionOrdered(list,d);
    st='added';
  }
  if(st!=='same')_mirrorDecisions(rec,list);
  return st;
}
function _nameKey(n){
  return convertArabicDigits(String(n==null?'':n)).toLowerCase()
    .replace(/[ً-ْٰـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[^؀-ۿ0-9a-z]/g,'');
}
function _idKey(x){return convertArabicDigits(String(x==null?'':x)).replace(/\D/g,'');}
function _editDist(a,b,max){
  if(a===b)return 0;if(Math.abs(a.length-b.length)>max)return max+1;
  let prev=[];for(let j=0;j<=b.length;j++)prev[j]=j;
  for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}
  return prev[b.length];
}
function _nameTokens(n){
  return convertArabicDigits(String(n==null?'':n)).toLowerCase()
    .replace(/[ً-ْٰـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[^؀-ۿ0-9a-z\s]/g,' ').split(/\s+/).filter(Boolean);
}
// تشابه الأسماء 0..1: بيتحمّل غلطة حرف في الكلمة، واسم ناقص كلمة (احمد محمد ~ احمد محمد علي)
function _nameSim(a,b){
  const ta=_nameTokens(a),tb=_nameTokens(b);
  if(!ta.length||!tb.length)return 0;
  const used=new Array(tb.length).fill(false);let m=0;
  ta.forEach(function(x){
    for(let j=0;j<tb.length;j++){
      if(used[j])continue;
      if(x===tb[j]||(x.length>=4&&tb[j].length>=4&&_editDist(x,tb[j],1)<=1)){used[j]=true;m++;break;}
    }
  });
  const mn=Math.min(ta.length,tb.length),mx=Math.max(ta.length,tb.length);
  let sim=m/mx;
  if(mn>=2&&m===mn)sim=Math.max(sim,0.9);
  return sim;
}
// المرضى المتطابقين مع صف صرف قديم (بالرقم القومي أو الاسم الحالي أو أي اسم قديم اتصلّح)
function rowMatchesPatient(r,p){
  return (p.id&&r.patientId===p.id)||r.patientName===p.name||(Array.isArray(p.oldNames)&&p.oldNames.includes(r.patientName));
}
// بينضّف قايمة مرضى (من ملف JSON أو شيت). نفس الاسم + نفس الرقم القومي (أو واحد منهم فاضي) = نفس المريض وبتتجمّع قراراته؛
// نفس الاسم برقم قومي مختلف = مريض تاني.
function cleanPatientsList(arr){
  const out=[];const byId=new Map(),byName=new Map();
  (Array.isArray(arr)?arr:[]).forEach(function(p){
    if(!p||typeof p!=='object')return;
    const name=String(p.name==null?'':p.name).trim();
    const id=String(p.id==null?'':p.id).trim();
    if(!name)return;
    const decs=_decisionsOf(p);
    const olds=(Array.isArray(p.oldNames)?p.oldNames:[]).map(x=>String(x).trim()).filter(Boolean);
    let exIdx=-1;
    if(id&&byId.has(id))exIdx=byId.get(id);
    else if(byName.has(name)){const c=byName.get(name);if(!id||!out[c].id)exIdx=c;}
    if(exIdx>=0){
      const ex=out[exIdx];
      if(!ex.id&&id){ex.id=id;byId.set(id,exIdx);}
      if(olds.length){ex.oldNames=Array.from(new Set([...(ex.oldNames||[]),...olds]));}
      if(decs.length){const list=_decisionsOf(ex);decs.forEach(d=>_insertDecisionOrdered(list,d));_mirrorDecisions(ex,list);}
      return;
    }
    const o={name,id};
    if(olds.length)o.oldNames=Array.from(new Set(olds));
    if(decs.length)_mirrorDecisions(o,decs);
    out.push(o);
    if(id)byId.set(id,out.length-1);
    if(!byName.has(name))byName.set(name,out.length-1);
  });
  return out;
}
// ── قراءة شيت إكسيل/CSV: بيدوّر على عمودي "اسم المريض" و"الرقم القومي" بالعناوين، ولو مفيش عناوين بياخد العمود الأول اسم والتاني رقم قومي ──
function _hdrNorm(v){return String(v==null?'':v).toLowerCase().replace(/[\s_\-\.]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
function _isNameHdr(h){return h.includes('اسم')||h.includes('name')||h.includes('مريض')||h.includes('patient');}
function _isIdHdr(h){return h.includes('قومي')||h.includes('بطاق')||h.includes('هوي')||h.includes('national')||h==='id'||h==='nid'||h.includes('nationalid');}
function _cellText(v){
  if(v==null||typeof v==='object')return '';
  if(typeof v==='number')return Number.isInteger(v)?String(Math.round(v)):String(v);
  return convertArabicDigits(String(v)).trim();
}
function _pad2(n){return String(n).padStart(2,'0');}
function _isDecDateHdr(h){return (h.includes('تاريخ')||h.includes('date'))&&(h.includes('قرار')||h.includes('decision'));}
function _isDecNoHdr(h){return (h.includes('قرار')||h.includes('decision'))&&!(h.includes('تاريخ')||h.includes('date'));}
function _fmtStrip(z){return String(z||'').replace(/"[^"]*"/g,'').replace(/\[[^\]]*\]/g,'').replace(/General/gi,'');}
function _isDateFmt(z){
  if(typeof XLSX!=='undefined'&&XLSX.SSF&&XLSX.SSF.is_date){try{return !!XLSX.SSF.is_date(String(z));}catch(e){}}
  return /[dmy]/i.test(_fmtStrip(z));
}
// بتحوّل خلايا الشيت لمصفوفة صفوف. الخلايا اللي شكلها تاريخ بتتحوّل لكائن {y,m,d,hasYear} عشان نعرف نقرا شهر/سنة القرار بدقة.
function _sheetRows(ws){
  if(!ws||!ws['!ref'])return [];
  const rng=XLSX.utils.decode_range(ws['!ref']);
  const rows=[];
  for(let r=rng.s.r;r<=rng.e.r;r++){
    const row=[];let any=false;
    for(let c=rng.s.c;c<=rng.e.c;c++){
      const cell=ws[XLSX.utils.encode_cell({r:r,c:c})];
      let v='';
      if(cell&&cell.v!=null&&cell.v!==''){
        any=true;
        if(cell.v instanceof Date){
          v={y:cell.v.getFullYear(),m:cell.v.getMonth()+1,d:cell.v.getDate(),hasYear:true};
        }else if(cell.t==='n'&&cell.z&&_isDateFmt(cell.z)){
          const dt=new Date(Date.UTC(1899,11,30)+Math.floor(cell.v)*86400000);
          v={y:dt.getUTCFullYear(),m:dt.getUTCMonth()+1,d:dt.getUTCDate(),hasYear:/y/i.test(_fmtStrip(cell.z))};
        }else v=cell.v;
      }
      row.push(v);
    }
    if(any)rows.push(row);
  }
  return rows;
}
// تاريخ قرار من نص: mm/yy أو mm/yyyy أو 0326 (من normDecisionDate) + yyyy-mm(-dd) + dd/mm/yyyy. '' = فاضي، null = مش مفهوم
function _decDateFromText(v){
  const t=convertArabicDigits(String(v==null?'':v)).trim();
  if(!t)return '';
  const n=normDecisionDate(t);
  if(n!==null)return n;
  let m=t.match(/^(\d{4})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*\d{1,2})?$/);
  if(m){const mm=parseInt(m[2],10);return (mm>=1&&mm<=12)?_pad2(mm)+'/'+m[1].slice(2):null;}
  m=t.match(/^(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{4})$/);
  if(m){const mm=parseInt(m[2],10);return (mm>=1&&mm<=12)?_pad2(mm)+'/'+m[3].slice(2):null;}
  return null;
}
function _decDateFromCell(v){
  if(v==null||v==='')return '';
  if(typeof v==='object'){
    if(v.hasYear)return _pad2(v.m)+'/'+String(v.y).slice(-2);
    // تاريخ من غير سنة: غالباً إكسيل حوّل "03/26" لـ 26 مارس — فاليوم هو السنة
    return (v.d>=0&&v.d<=99)?_pad2(v.m)+'/'+_pad2(v.d):null;
  }
  if(typeof v==='number'){
    if(!isFinite(v))return null;
    const t=String(Math.round(v));
    return t.length>4?null:normDecisionDate(t.padStart(4,'0'));
  }
  return _decDateFromText(v);
}
let _badDecDates=0;
let _dateOnlyRows=0;
let _pendingSheet=null;
// إحصائيات محتوى عمود (عشان نتأكد إن العمود فعلاً اسم / رقم قومي / تاريخ مهما كان عنوانه أو ترتيبه)
function _colStats(rows,hdrRow,c){
  let n=0,id14=0,nameLike=0,dateLike=0;
  for(let r=hdrRow+1;r<rows.length;r++){
    const v=rows[r][c];
    if(v===''||v==null)continue;
    n++;
    if(typeof v==='object'){dateLike++;continue;}
    const t=_cellText(v);
    if(/^\d{14}$/.test(t.replace(/[\s\-]/g,'')))id14++;
    if(/[A-Za-z؀-ۿ]/.test(t)&&!/^\d+$/.test(t)&&(/\s/.test(t)||t.length>=8))nameLike++;
    if(typeof v==='string'&&/^\d{1,2}\s*[\/\-.]\s*\d{2,4}$/.test(convertArabicDigits(v).trim()))dateLike++;
  }
  return {n:n,id14:n?id14/n:0,name:n?nameLike/n:0,date:n?dateLike/n:0};
}
function _isIndexCol(rows,hdrRow,c){
  let k=0;
  for(let r=hdrRow+1;r<rows.length;r++){
    const v=rows[r][c];if(v===''||v==null)continue;
    k++;if(Number(v)!==k)return false;
  }
  return k>0;
}
// بيحدد أعمدة (اسم / رقم قومي / رقم قرار / تاريخ قرار) في شيت واحد. بالعناوين لو موجودة، وبعدين بيراجع بالمحتوى.
function _analyzeSheet(rows,withHeader){
  if(!rows.length)return null;
  const ncols=rows.reduce((m,r)=>Math.max(m,r.length),0);
  let hdrRow=-1,nameCol=-1,idCol=-1,decNoCol=-1,decDateCol=-1;
  for(let r=0;r<Math.min(rows.length,10)&&hdrRow<0;r++){
    const hs=rows[r].map(_hdrNorm);
    const nc=hs.findIndex(h=>_isNameHdr(h)&&!_isDecNoHdr(h)&&!_isDecDateHdr(h));
    if(nc>=0){
      hdrRow=r;nameCol=nc;
      idCol=hs.findIndex((h,i)=>i!==nc&&_isIdHdr(h));
      decNoCol=hs.findIndex((h,i)=>i!==nc&&i!==idCol&&_isDecNoHdr(h));
      decDateCol=hs.findIndex((h,i)=>i!==nc&&i!==idCol&&i!==decNoCol&&_isDecDateHdr(h));
      if(decNoCol>=0&&decDateCol<0)decDateCol=hs.findIndex((h,i)=>i!==nc&&i!==idCol&&i!==decNoCol&&(h==='تاريخ'||h==='date'));
    }
  }
  if(withHeader){
    if(hdrRow<0)return null;
    // مراجعة بالمحتوى: عمود الرقم القومي لازم أغلب قيمه 14 رقم — لو مش كده وفي عمود تاني كده، نصحّح (وده بيمنع إن رقم القرار يدخل مكان الرقم القومي)
    const st=[];for(let c=0;c<ncols;c++)st.push(_colStats(rows,hdrRow,c));
    const idOk=idCol>=0&&st[idCol].id14>=0.5;
    if(!idOk){
      let best=-1;
      for(let c=0;c<ncols;c++){if(c===nameCol||c===idCol)continue;if(st[c].id14>=0.5&&(best<0||st[c].id14>st[best].id14))best=c;}
      if(best>=0){
        const old=idCol;idCol=best;
        if(decNoCol===best)decNoCol=old;
        if(decDateCol===best)decDateCol=-1;
      }
    }
  }else{
    if(hdrRow>=0)return null; // شيت فيه عناوين بيتعالج في الجولة الأولى
    // من غير عناوين: التحديد بالمحتوى بالكامل
    const st=[];for(let c=0;c<ncols;c++)st.push(_colStats(rows,-1,c));
    const pick=(fn,excl,min)=>{let best=-1;for(let c=0;c<ncols;c++){if(excl.includes(c)||!st[c].n)continue;const v=fn(st[c]);if(v>=min&&(best<0||v>fn(st[best])))best=c;}return best;};
    nameCol=pick(x=>x.name,[],0.6);if(nameCol<0)nameCol=0;
    idCol=pick(x=>x.id14,[nameCol],0.5);if(idCol<0)idCol=(ncols>1&&nameCol!==1)?1:-1;
    decDateCol=pick(x=>x.date,[nameCol,idCol],0.6);
    for(let c=0;c<ncols&&decNoCol<0;c++){
      if([nameCol,idCol,decDateCol].includes(c)||!st[c].n)continue;
      if(_isIndexCol(rows,-1,c))continue;
      decNoCol=c;
    }
  }
  const labels=[];
  for(let c=0;c<ncols;c++){
    let L='';let n=c+1;while(n>0){const k=(n-1)%26;L=String.fromCharCode(65+k)+L;n=Math.floor((n-1)/26);}
    const h=(hdrRow>=0&&rows[hdrRow][c]!=null&&typeof rows[hdrRow][c]!=='object')?String(rows[hdrRow][c]).trim():'';
    labels.push((h?h+' — ':'')+'عمود '+L);
  }
  return {rows:rows,hdrRow:hdrRow,ncols:ncols,labels:labels,cols:{name:nameCol,id:idCol,dec:decNoCol,date:decDateCol}};
}
function _extractPatients(meta){
  _badDecDates=0;_dateOnlyRows=0;
  const rows=meta.rows,c=meta.cols,list=[];
  for(let r=meta.hdrRow+1;r<rows.length;r++){
    const row=rows[r];
    const name=_cellText(row[c.name]);
    if(!name||/^\d+$/.test(name))continue; // صف فاضي أو عمود ترقيم مش اسم
    const item={name:name,id:c.id>=0?_cellText(row[c.id]).replace(/[\s\-]/g,''):''};
    const decNo=c.dec>=0?_cellText(row[c.dec]):'';
    if(decNo)item.decisionNo=decNo;
    if(c.date>=0){
      const dv=_decDateFromCell(row[c.date]);
      if(dv===null)_badDecDates++;else if(dv){if(decNo)item.decisionDate=dv;else _dateOnlyRows++;}
    }
    list.push(item);
  }
  return cleanPatientsList(list);
}
function analyzeWorkbook(wb){
  for(const withHeader of [true,false]){
    for(const sn of wb.SheetNames){
      const meta=_analyzeSheet(_sheetRows(wb.Sheets[sn]),withHeader);
      if(!meta)continue;
      if(_extractPatients(meta).length)return meta;
    }
  }
  return null;
}
function patientsFromWorkbook(wb){
  const meta=analyzeWorkbook(wb);
  return meta?_extractPatients(meta):[];
}
function onPatientsRestoreFile(input){
  const file=input.files&&input.files[0];
  if(!file)return;
  const isSheet=/\.(xlsx|xls|csv)$/i.test(file.name);
  const isCsv=/\.csv$/i.test(file.name);
  const reader=new FileReader();
  reader.onload=function(e){
    try{
      let list;
      _pendingSheet=null;
      if(isSheet){
        if(typeof XLSX==='undefined'){toast('مكتبة الإكسيل مش متحمّلة — اتصل بالنت مرة واحدة وجرب تاني','error');return;}
        const wb=isCsv?XLSX.read(e.target.result,{type:'string',raw:true}):XLSX.read(e.target.result,{type:'array',cellNF:true}); // CSV بنقراه كنص خام (من غير ما إكسيل يحوّل 03/26 لتاريخ) — وcellNF عشان نعرف شكل خلايا التاريخ
        const meta=analyzeWorkbook(wb);
        list=meta?_extractPatients(meta):[];
        _pendingSheet=meta;
      }else{
        const data=JSON.parse(e.target.result);
        list=cleanPatientsList(Array.isArray(data)?data:data&&data.patients);
      }
      if(!list.length){toast(isSheet?'ملقيتش مرضى في الشيت — لازم يبقى فيه عمود اسم (وعمود رقم قومي)':'الملف مفيهوش بيانات مرضى صالحة','error');return;}
      _pendingPatientsRestore=list;
      buildRestoreMappingUI();
      refreshRestoreModal();
      document.getElementById('restorePatientsModal').classList.add('open');
    }catch(err){
      console.error('patients restore failed:',err);
      toast('ملف غير صالح أو تالف','error');
    }
  };
  if(isSheet&&!isCsv)reader.readAsArrayBuffer(file);else reader.readAsText(file);
  input.value='';
}
// اختيار الأعمدة يدوي (بيظهر مع الشيتات بس) — لو القراءة التلقائية غلطت في عمود
function buildRestoreMappingUI(){
  const box=document.getElementById('rpMapping');
  if(!_pendingSheet){box.style.display='none';return;}
  const m=_pendingSheet;
  const opts=(allowNone)=>(allowNone?'<option value="-1">— مفيش —</option>':'')+m.labels.map((l,i)=>'<option value="'+i+'">'+escHtml(l)+'</option>').join('');
  [['rpColName','name',false],['rpColId','id',true],['rpColDec','dec',true],['rpColDate','date',true]].forEach(function(x){
    const el=document.getElementById(x[0]);
    el.innerHTML=opts(x[2]);
    el.value=String(m.cols[x[1]]);
  });
  box.style.display='block';
}
function onRestoreMappingChange(){
  if(!_pendingSheet)return;
  const g=id=>parseInt(document.getElementById(id).value,10);
  _pendingSheet.cols={name:g('rpColName'),id:g('rpColId'),dec:g('rpColDec'),date:g('rpColDate')};
  _pendingPatientsRestore=_extractPatients(_pendingSheet);
  refreshRestoreModal();
}
function decisionsText(p){
  return _decisionsOf(p).map(d=>d.no+(d.date?' ('+d.date+')':'')).join('، ');
}
function refreshRestoreModal(){
  const list=_pendingPatientsRestore||[];
  document.getElementById('rpFileCount').textContent=list.length;
  document.getElementById('rpCurCount').textContent=S.patients.length;
  const withDec=list.filter(p=>_decisionsOf(p).length).length;
  document.getElementById('rpDecInfo').innerHTML=withDec?('منهم <strong>'+withDec+'</strong> معاهم رقم/تاريخ قرار.'):'مفيش أرقام قرارات في الملف.';
  const w=[];
  if(_pendingSheet&&_badDecDates)w.push('⚠️ '+_badDecDates+' تاريخ قرار مش مفهوم واتجاهل (الصيغة المطلوبة mm/yy).');
  if(_pendingSheet&&_dateOnlyRows)w.push('⚠️ '+_dateOnlyRows+' صف فيه تاريخ قرار من غير رقم قرار واتجاهل.');
  document.getElementById('rpBadDates').textContent=w.join(' ');
  const badIds=list.filter(p=>p.id&&!/^\d{14}$/.test(p.id)).length;
  document.getElementById('rpIdWarn').textContent=badIds?('⚠️ '+badIds+' رقم قومي مش 14 رقم — راجع المعاينة تحت وتأكد إن عمود الرقم القومي صح.'):'';
  const prev=list.slice(0,4);
  document.getElementById('rpPreview').innerHTML=prev.length?('<table class="edit-tbl" style="font-size:12px;width:100%;"><thead><tr><th>الاسم</th><th>الرقم القومي</th><th>القرارات (رقم + تاريخ)</th></tr></thead><tbody>'
    +prev.map(p=>'<tr><td>'+escHtml(p.name)+'</td><td style="font-family:monospace;">'+(escHtml(p.id)||'—')+'</td><td>'+(escHtml(decisionsText(p))||'—')+'</td></tr>').join('')
    +'</tbody></table>'):'';
}
// الدمج الذكي: بيقارن الشيت بالمرضى على السيستم ويصحّح من غير ما يلمس اليوميات/الأرشيف/المنصرفات:
//  1) نفس الرقم القومي ← الاسم بيتصلّح حسب الشيت
//  2) نفس الاسم (برقم قومي مختلف أو فاضي) ← الرقم القومي بيتصلّح حسب الشيت
//  3) قرارات المريض: نفس رقم القرار ← بيتأكد من التاريخ (وبيصلّحه حسب الشيت)، رقم قرار جديد ← بيتضاف والقديم بيفضل
//  4) مريض مش موجود ← بيتضاف
function smartMergePatients(list){
  const today=todayISO();
  const changes=[];
  const counts={added:0,nameFixed:0,idFixed:0,decAdded:0,decFixed:0,dupMerged:0,unchanged:0};
  const cur=S.patients;
  const claimed=new Set();
  const matched=new Array(list.length).fill(null);
  const touched=new Set();
  const removed=new Set();
  const addOld=function(rec,oldName){
    if(oldName&&oldName!==rec.name){rec.oldNames=Array.isArray(rec.oldNames)?rec.oldNames:[];if(!rec.oldNames.includes(oldName))rec.oldNames.push(oldName);}
  };
  const log=function(type,text){changes.push({type:type,text:text});};
  const fixName=function(rec,f,why){
    if(rec.name===f.name)return;
    log('name','الاسم: «'+rec.name+'» ← «'+f.name+'»'+why);
    const prev=rec.name;rec.name=f.name;addOld(rec,prev);counts.nameFixed++;touched.add(rec);
  };
  // 1) بالرقم القومي
  list.forEach(function(f,i){
    if(!f.id)return;
    const fk=_idKey(f.id);const rec=cur.find(p=>p.id&&_idKey(p.id)===fk&&!claimed.has(p));
    if(!rec)return;
    claimed.add(rec);matched[i]=rec;
  });
  list.forEach(function(f,i){
    const rec=matched[i];if(!rec)return;
    fixName(rec,f,' (رقم قومي '+f.id+')');
    if(f.id&&rec.id!==f.id){rec.id=f.id;touched.add(rec);} // توحيد شكل الرقم (مسافات/أرقام عربي)
    // سجل تاني بنفس الاسم ومن غير رقم قومي = تكرار لنفس المريض → بيتدمج فيه
    cur.forEach(function(q){
      if(q===rec||claimed.has(q)||removed.has(q)||q.id)return;
      if(_nameSim(q.name,f.name)<0.75)return;
      const dl=_decisionsOf(rec);
      _decisionsOf(q).forEach(d=>_insertDecisionOrdered(dl,d));
      if(dl.length)_mirrorDecisions(rec,dl);
      addOld(rec,q.name);
      (q.oldNames||[]).forEach(n=>addOld(rec,n));
      removed.add(q);counts.dupMerged++;touched.add(rec);
      log('dup','سجل مكرر «'+q.name+'» (من غير رقم قومي) اتدمج في «'+rec.name+'»');
    });
  });
  // 2) بالاسم للي ملقيناش لهم رقم قومي
  list.forEach(function(f,i){
    if(matched[i])return;
    const k=_nameKey(f.name);
    const cands=cur.filter(q=>!claimed.has(q)&&!removed.has(q)&&_nameKey(q.name)===k);
    const rec=cands.find(q=>q.name===f.name)||cands[0];
    if(!rec)return;
    claimed.add(rec);matched[i]=rec;
    if(f.id&&rec.id!==f.id){
      log('id','الرقم القومي: «'+rec.name+'» '+(rec.id||'(فاضي)')+' ← '+f.id);
      rec.id=f.id;counts.idFixed++;touched.add(rec);
    }
    fixName(rec,f,' (تصحيح كتابة الاسم)');
  });
  // 2.5) تطابق تقريبي: غلطة في الرقم القومي (حرف/حرفين) أو اختلاف بسيط في كتابة الاسم، عشان ما يتضافش نفس المريض مرتين
  list.forEach(function(f,i){
    if(matched[i])return;
    const fk=_idKey(f.id);
    let best=null,bs=0,tie=false;
    cur.forEach(function(q){
      if(claimed.has(q)||removed.has(q))return;
      const qk=_idKey(q.id);
      const sim=_nameSim(q.name,f.name);
      let ok=false,score=sim;
      if(!qk||!fk)ok=sim>=0.75;                                   // واحد منهم من غير رقم قومي
      else if(qk.length===fk.length&&_editDist(qk,fk,2)<=2)ok=sim>=0.5; // رقم قومي فيه غلطة بسيطة
      else ok=sim>=0.9;                                            // اسم شبه مطابق والرقم مختلف تماماً
      if(!ok)return;
      if(score>bs){best=q;bs=score;tie=false;}else if(score===bs&&best)tie=true;
    });
    if(!best||tie)return;
    claimed.add(best);matched[i]=best;
    if(f.id&&_idKey(best.id)!==fk){
      log('id','الرقم القومي: «'+best.name+'» '+(best.id||'(فاضي)')+' ← '+f.id+' (تطابق تقريبي بالاسم)');
      best.id=f.id;counts.idFixed++;touched.add(best);
    }
    fixName(best,f,' (تطابق تقريبي)');
  });
  // 3) القرارات للمرضى الموجودين + 4) المرضى الجداد
  list.forEach(function(f,i){
    const rec=matched[i];
    const fdecs=_decisionsOf(f);
    if(!rec){
      const o={name:f.name,id:f.id||''};
      if(fdecs.length)_mirrorDecisions(o,fdecs.map(d=>({no:d.no,date:d.date,at:d.at||today})));
      cur.push(o);counts.added++;
      log('new','مريض جديد: «'+f.name+'»'+(f.id?' ('+f.id+')':'')+(fdecs.length?' — قرارات: '+decisionsText(o):''));
      return;
    }
    if(!fdecs.length)return;
    const dl=_decisionsOf(rec);let dirty=false;
    fdecs.forEach(function(d){
      const k=normDecisionNo(d.no);
      const ex=dl.find(x=>normDecisionNo(x.no)===k);
      if(ex){
        if(ex.no!==d.no){log('dec','رقم القرار «'+rec.name+'»: '+ex.no+' ← '+d.no);ex.no=d.no;ex.at=today;counts.decFixed++;dirty=true;}
        if(d.date&&ex.date!==d.date){log('dec','تاريخ القرار '+ex.no+' («'+rec.name+'»): '+(ex.date||'(فاضي)')+' ← '+d.date);ex.date=d.date;ex.at=today;counts.decFixed++;dirty=true;}
      }else{
        const had=dl.length;
        _insertDecisionOrdered(dl,{no:d.no,date:d.date,at:today});
        log('decnew','قرار جديد '+d.no+(d.date?' ('+d.date+')':'')+' اتضاف لـ «'+rec.name+'»'+(had?' — القرارات القديمة ('+dl.filter(x=>normDecisionNo(x.no)!==k).map(x=>x.no).join('، ')+') فضلت زي ما هي':''));
        counts.decAdded++;dirty=true;
      }
    });
    if(dirty){_mirrorDecisions(rec,dl);touched.add(rec);}
  });
  if(removed.size)S.patients=S.patients.filter(p=>!removed.has(p));
  counts.unchanged=list.filter((f,i)=>matched[i]&&!touched.has(matched[i])).length;
  return {changes:changes,counts:counts};
}
function showMergeReport(res){
  const c=res.counts;
  const chip=(n,t,col)=>n?'<span style="background:'+col+';color:#fff;padding:3px 12px;border-radius:20px;font-size:12.5px;font-weight:700;">'+t+': '+n+'</span>':'';
  document.getElementById('mrpSummary').innerHTML=
    chip(c.nameFixed,'أسماء اتصلّحت','#1A7A4A')+chip(c.idFixed,'أرقام قومية اتصلّحت','#B5302A')+chip(c.decFixed,'قرارات اتراجعت/اتصلّحت','#6C3483')
    +chip(c.decAdded,'قرارات جديدة','#0E6E8C')+chip(c.added,'مرضى جداد','#C9A84C')+chip(c.dupMerged,'سجلات مكررة اتدمجت','#555')
    +'<span style="background:var(--light);color:var(--text2);padding:3px 12px;border-radius:20px;font-size:12.5px;">مطابقين من غير تغيير: '+c.unchanged+'</span>';
  const icons={name:'✏️',id:'🪪',dec:'📅',decnew:'➕',new:'🆕',dup:'🔗'};
  const MAX=400;
  const lines=res.changes.slice(0,MAX).map(x=>'<div>'+(icons[x.type]||'•')+' '+escHtml(x.text)+'</div>').join('');
  document.getElementById('mrpList').innerHTML=(lines||'<div style="color:var(--text3);text-align:center;padding:14px;">مفيش أي تغيير — كل المرضى مطابقين للشيت.</div>')+(res.changes.length>MAX?'<div style="color:var(--text3);">... و '+(res.changes.length-MAX)+' تغيير تاني</div>':'');
  document.getElementById('mergeReportModal').classList.add('open');
}
function applyPatientsRestore(mode){
  const list=_pendingPatientsRestore;
  if(!list||!list.length){closeModal('restorePatientsModal');return;}
  const today=todayISO();
  if(mode==='replace'){
    S.patients=list.map(function(p){const o={...p};const dl=_decisionsOf(o).map(d=>({no:d.no,date:d.date,at:d.at||today}));_mirrorDecisions(o,dl);return o;});
    const withDec=S.patients.filter(p=>_decisionsOf(p).length).length;
    _pendingPatientsRestore=null;
    save();resetDecisionAuto();renderPatientsDB();
    if(typeof updateStats==='function')updateStats();
    if(typeof updateBackupStats==='function')updateBackupStats();
    closeModal('restorePatientsModal');
    toast('✓ تم استبدال المرضى بـ '+list.length+' مريض'+(withDec?(' — '+withDec+' منهم بقراراتهم'):'')+' — اليوميات لم تتأثر','success');
    return;
  }
  const res=smartMergePatients(list);
  _pendingPatientsRestore=null;
  save();resetDecisionAuto();renderPatientsDB();
  if(typeof updateStats==='function')updateStats();
  if(typeof updateBackupStats==='function')updateBackupStats();
  closeModal('restorePatientsModal');
  showMergeReport(res);
}

// ═══════════════════════════════════════════════════════════════
// ══ حذف كل المرضى (قاعدة بيانات المرضى بس) ═════════════════════
// ═══════════════════════════════════════════════════════════════
function openDeleteAllPatientsModal(){
  if(!S.patients.length){toast('قاعدة بيانات المرضى فاضية أصلاً','error');return;}
  document.getElementById('delAllPatCount').textContent=S.patients.length;
  document.getElementById('delAllPatInput').value='';
  onDeleteAllPatientsInput();
  document.getElementById('deleteAllPatientsModal').classList.add('open');
  setTimeout(()=>document.getElementById('delAllPatInput').focus(),100);
}
function onDeleteAllPatientsInput(){
  const ok=document.getElementById('delAllPatInput').value.trim()==='حذف';
  const btn=document.getElementById('delAllPatBtn');
  btn.disabled=!ok;
  btn.style.background=ok?'var(--crimson)':'#ccc';
  btn.style.color=ok?'white':'#999';
  btn.style.cursor=ok?'pointer':'not-allowed';
}
function executeDeleteAllPatients(){
  if(document.getElementById('delAllPatInput').value.trim()!=='حذف')return;
  const n=S.patients.length;
  S.patients=[]; // بس المرضى — اليوميات والأرشيف وباقي البيانات مش بتتلمس
  save();
  // صفحة الإدخال: امسح أي اقتراحات/أخطاء/قرار تلقائي مرتبط بالمرضى المحذوفين
  ['nameDropdown','idDropdown'].forEach(function(id){const el=document.getElementById(id);if(el){el.classList.remove('open');el.innerHTML='';}});
  clearPatientFieldErrors();
  resetDecisionAuto();
  renderPatientsDB();
  if(typeof updateStats==='function')updateStats();
  if(typeof updateBackupStats==='function')updateBackupStats();
  closeModal('deleteAllPatientsModal');
  toast('تم حذف '+n+' مريض من قاعدة البيانات — اليوميات لم تتأثر','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ RESET ALL DATA ════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function openResetModal(){
  document.getElementById('resetConfirmInput').value='';
  const btn=document.getElementById('resetConfirmBtn');
  btn.disabled=true;
  btn.style.background='#ccc';btn.style.color='#999';btn.style.cursor='not-allowed';
  document.getElementById('resetModal').classList.add('open');
  setTimeout(()=>document.getElementById('resetConfirmInput').focus(),150);
}

function onResetInput(){
  const val=document.getElementById('resetConfirmInput').value.trim();
  const btn=document.getElementById('resetConfirmBtn');
  const ok=val==='حذف';
  btn.disabled=!ok;
  btn.style.background=ok?'var(--crimson)':'#ccc';
  btn.style.color=ok?'white':'#999';
  btn.style.cursor=ok?'pointer':'not-allowed';
}

function executeReset(){
  if(document.getElementById('resetConfirmInput').value.trim()!=='حذف'){return;}
  // Reset all state
  S.items=[];S.nextId=1;S.patients=[];S.currentItems=[];
  S.daily={};S.archive={};S.receipts=[];
  S.inventory={};S.archiveInventory={};S.activeInvMonth='';
  rcptNextId=1;
  try{localStorage.removeItem('pharm_v4');}catch(e){}
  save();
  pushDocToCloud('daily',['daily']); // مسح شامل مقصود — لازم يمسح اليومية من السحابة كمان
  pushDocToCloud('receipts',['receipts']); // ونفس الكلام على الوارد
  // Re-render everything
  renderItemsGrid();renderDaily();renderArchive();renderReceipts();
  renderInventory();updateStats();updateBackupStats();renderPatientsDB();
  closeModal('resetModal');
  toast('تم مسح جميع البيانات نهائياً','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ MONTHLY FINANCIAL REPORT (الجرد الشهري المالي) ═══════════
// ═══════════════════════════════════════════════════════════════
function openMonthlyReportModal(){
  const months=Object.keys(S.inventory).sort().reverse();
  if(!months.length){toast('لا توجد بيانات جرد','error');return;}
  const sel=document.getElementById('mrMonthSel');
  sel.innerHTML=months.map(mk=>{
    const [y,mo]=mk.split('-');
    return `<option value="${mk}" ${mk===S.activeInvMonth?'selected':''}>${y}/${mo}</option>`;
  }).join('');
  renderMonthlyReport();
  document.getElementById('monthlyReportModal').classList.add('open');
}

function renderMonthlyReport(){
  const mk=document.getElementById('mrMonthSel').value;
  const inv=S.inventory[mk];
  const [y,mo]=mk.split('-');
  const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const monthLabel=`${monthNames[parseInt(mo)-1]} ${y}`;

  document.getElementById('monthlyReportTitle').textContent=`📊 الجرد الشهري — صيدلية نفقة الدولة خارجي — ${monthLabel}`;
  document.getElementById('monthlyReportMeta').textContent=`شهر: ${mk}`;

  if(!inv||!inv.items.length){
    document.getElementById('mrHead').innerHTML='';
    document.getElementById('mrBody').innerHTML='';
    document.getElementById('mrNoData').style.display='block';
    return;
  }
  document.getElementById('mrNoData').style.display='none';

  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));

  document.getElementById('mrHead').innerHTML=`
    <tr style="background:var(--navy);color:white;">
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);width:40px;">#</th>
      <th style="padding:10px 12px;text-align:right;font-size:12px;border:1px solid rgba(255,255,255,0.2);">اسم الصنف</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);">رصيد أول المدة</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);background:#1A7A4A;">الوارد</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);background:#B5302A;">المنصرف</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);background:#0E6E8C;">الرصيد (الباقي)</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);background:#C9A84C;color:#0B1929;">سعر الوحدة</th>
      <th style="padding:10px 12px;text-align:center;font-size:12px;border:1px solid rgba(255,255,255,0.2);background:#6C3483;">إجمالي القيمة</th>
    </tr>`;

  let grandTotal=0;
  const rowsHtml=sorted.map((r,i)=>{
    const item=S.items.find(it=>it.name===r.name);
    const price=item?(item.price||0):0;
    const value=price*r.balance;
    grandTotal+=value;
    const even=i%2===0;
    const bg=even?'#ffffff':'#EEF4F8';
    const balColor=r.balance<=0?'var(--crimson)':r.balance<=LOW_STOCK_THRESHOLD?'#B7950B':'var(--sage)';
    return `<tr style="background:${bg};">
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;color:var(--text3);font-weight:700;">${i+1}</td>
      <td style="padding:8px 12px;border:1px solid var(--border);font-weight:700;font-size:14px;">${r.name}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:700;color:var(--teal);">${r.opening}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:700;color:var(--sage);">${r.in}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:700;color:var(--crimson);">${r.out}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:900;font-size:15px;color:${balColor};">${r.balance}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:700;color:var(--gold);">${price>0?price.toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2}):'—'}</td>
      <td style="padding:8px 10px;border:1px solid var(--border);text-align:center;font-weight:900;color:#6C3483;background:rgba(108,52,131,0.06);">${price>0?value.toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2}):'—'}</td>
    </tr>`;
  }).join('');

  const totOpen=sorted.reduce((s,r)=>s+(r.opening||0),0);
  const totIn=sorted.reduce((s,r)=>s+r.in,0);
  const totOut=sorted.reduce((s,r)=>s+r.out,0);
  const totBal=sorted.reduce((s,r)=>s+r.balance,0);

  const totalRow=`<tr style="background:linear-gradient(90deg,#FBF0D0,#FEFDF6);border-top:2px solid var(--gold);">
    <td colspan="2" style="padding:10px 14px;border:1px solid var(--gold);font-weight:900;font-size:14px;text-align:center;">الإجمالي</td>
    <td style="padding:10px;border:1px solid var(--gold);text-align:center;font-weight:900;color:var(--teal);">${totOpen}</td>
    <td style="padding:10px;border:1px solid var(--gold);text-align:center;font-weight:900;color:var(--sage);">${totIn}</td>
    <td style="padding:10px;border:1px solid var(--gold);text-align:center;font-weight:900;color:var(--crimson);">${totOut}</td>
    <td style="padding:10px;border:1px solid var(--gold);text-align:center;font-weight:900;color:var(--navy);">${totBal}</td>
    <td style="padding:10px;border:1px solid var(--gold);text-align:center;"></td>
    <td style="padding:10px;border:2px solid var(--gold);text-align:center;font-weight:900;font-size:15px;color:var(--navy);background:var(--gold3);">${grandTotal.toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2})} جنيه</td>
  </tr>`;

  document.getElementById('mrBody').innerHTML=rowsHtml+totalRow;
}

function printMonthlyReportA4(mkParam){
  const mk=mkParam||document.getElementById('mrMonthSel').value;
  const inv=S.inventory[mk];
  if(!inv||!inv.items.length){toast('لا توجد بيانات للطباعة','error');return;}
  const [y,mo]=mk.split('-');
  const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const monthLabel=monthNames[parseInt(mo)-1]+' '+y;
  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  let grandTotal=0;
  const rowsData=sorted.map((r,i)=>{
    const item=S.items.find(it=>it.name===r.name);
    const price=item?(item.price||0):0;
    const value=price*r.balance;
    grandTotal+=value;
    return {idx:i+1,name:r.name,opening:r.opening,in:r.in,out:r.out,balance:r.balance,price:price,value:value};
  });
  const totOpen=sorted.reduce((s,r)=>s+(r.opening||0),0);
  const totIn=sorted.reduce((s,r)=>s+r.in,0);
  const totOut=sorted.reduce((s,r)=>s+r.out,0);
  const totBal=sorted.reduce((s,r)=>s+r.balance,0);
  const ROWS_PER_PAGE=28;
  const pages=[];
  for(let i=0;i<rowsData.length;i+=ROWS_PER_PAGE){pages.push(rowsData.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const fmtNum=function(v){return v.toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2});};
  const today=new Date().toLocaleDateString('ar-EG');
  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(r){
      const balColor=r.balance<=0?'#B5302A':(r.balance<=LOW_STOCK_THRESHOLD?'#B7950B':'#1A7A4A');
      let tr='<tr>';
      tr+='<td>'+r.idx+'</td>';
      tr+='<td class="a4-name-cell">'+r.name+'</td>';
      tr+='<td>'+r.opening+'</td>';
      tr+='<td>'+r.in+'</td>';
      tr+='<td>'+r.out+'</td>';
      tr+='<td class="a4-bal" style="color:'+balColor+';">'+r.balance+'</td>';
      tr+='<td>'+(r.price>0?fmtNum(r.price):'\u2014')+'</td>';
      tr+='<td>'+(r.price>0?fmtNum(r.value):'\u2014')+'</td>';
      tr+='</tr>';
      return tr;
    }).join('');
    let totalRowHtml='';
    if(isLastPage){
      totalRowHtml='<tr class="a4-total-row">';
      totalRowHtml+='<td colspan="2">الإجمالي</td>';
      totalRowHtml+='<td>'+totOpen+'</td>';
      totalRowHtml+='<td>'+totIn+'</td>';
      totalRowHtml+='<td>'+totOut+'</td>';
      totalRowHtml+='<td>'+totBal+'</td>';
      totalRowHtml+='<td></td>';
      totalRowHtml+='<td>'+fmtNum(grandTotal)+'</td>';
      totalRowHtml+='</tr>';
    }
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير المستشفى</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page">';
    page+='<div class="a4-header">';
    page+='<div><h1>\ud83d\udcca الجرد الشهري — صيدلية نفقة الدولة خارجي — '+monthLabel+'</h1>';
    page+='<div class="a4-sub">نظام صرف الأدوية | Health Dispensary \u2014 تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<table class="a4-table"><thead><tr>';
    page+='<th style="width:28px;">#</th>';
    page+='<th class="a4-name-col">اسم الصنف</th>';
    page+='<th>رصيد أول المدة</th>';
    page+='<th>الوارد</th>';
    page+='<th>المنصرف</th>';
    page+='<th>الرصيد الحالي</th>';
    page+='<th>سعر الوحدة</th>';
    page+='<th>إجمالي القيمة</th>';
    page+='</tr></thead><tbody>'+rowsHtml+totalRowHtml+'</tbody></table>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد الأصناف: '+rowsData.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html);
}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT صحة 44 — نموذج الجرد الشهري المفصّل ════════════════
// ═══════════════════════════════════════════════════════════════
function printSeha44(){
  const mk=S.activeInvMonth||Object.keys(S.inventory).sort().reverse()[0];
  const inv=S.inventory[mk];
  if(!inv||!inv.items.length){toast('لا توجد بيانات للطباعة','error');return;}
  const [y,mo]=mk.split('-');
  const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const monthLabel=monthNames[parseInt(mo)-1]+' '+y;

  // ترتيب الأصناف أبجدياً
  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  const itemNames=sorted.map(r=>r.name);

  // واردات الشهر مجمّعة لكل صنف
  const monthReceipts=S.receipts.filter(r=>getMonthKey(r.date)===mk);
  const receiptsByItem={};
  itemNames.forEach(n=>{receiptsByItem[n]=[];});
  monthReceipts.forEach(r=>{if(receiptsByItem[r.itemName]!==undefined)receiptsByItem[r.itemName].push(r);});
  itemNames.forEach(n=>receiptsByItem[n].sort((a,b)=>a.date.localeCompare(b.date)));

  // أقصى عدد وارد لأي صنف (على الأقل 1 خانة)
  const maxReceipts=Math.max(1,...itemNames.map(n=>receiptsByItem[n].length));

  // أيام المنصرفات في الشهر
  const allDaysSource={...S.daily,...S.archive};
  const datesInMonth=Object.keys(allDaysSource).filter(d=>d.startsWith(mk)).sort();
  const dailyOutMap={};
  datesInMonth.forEach(d=>{
    dailyOutMap[d]={};
    (allDaysSource[d]||[]).forEach(pat=>{
      Object.entries(pat.items).forEach(([name,qty])=>{dailyOutMap[d][name]=(dailyOutMap[d][name]||0)+qty;});
    });
  });

  const today=new Date().toLocaleDateString('ar-EG');
  const ITEMS_PER_PAGE=12; // عدد الأصناف في كل صفحة (عرض A4 أفقي)

  const pages=[];
  for(let i=0;i<itemNames.length;i+=ITEMS_PER_PAGE)pages.push(itemNames.slice(i,i+ITEMS_PER_PAGE));
  if(!pages.length)pages.push([]);

  const dash='—';

  let html='';
  pages.forEach(function(pageItems,pageIdx){
    const isLast=pageIdx===pages.length-1;

    // === بناء صفوف الجدول ===
    let rows='';

    // 1. رصيد أول المدة
    rows+='<tr class="s44-opening-row">';
    rows+='<th class="s44-row-label">رصيد أول المدة</th>';
    pageItems.forEach(function(n){
      const r=inv.items.find(x=>x.name===n);
      rows+='<td>'+(r?r.opening:dash)+'</td>';
    });
    rows+='</tr>';

    // فاصل
    rows+='<tr class="s44-divider"><th></th>'+pageItems.map(()=>'<td></td>').join('')+'</tr>';

    // 2. الواردات — لكل وارد 4 صفوف (كمية، شركة، إذن التسليم، تاريخ)
    for(let ri=0;ri<maxReceipts;ri++){
      const label='وارد '+(ri+1);
      rows+='<tr class="s44-rcpt-qty">';
      rows+='<th class="s44-row-label">'+label+' — الكمية</th>';
      pageItems.forEach(function(n){
        const r=receiptsByItem[n][ri];
        rows+='<td>'+(r?r.qty:dash)+'</td>';
      });
      rows+='</tr>';

      rows+='<tr class="s44-rcpt-co">';
      rows+='<th class="s44-row-label s44-sub-label">الشركة</th>';
      pageItems.forEach(function(n){
        const r=receiptsByItem[n][ri];
        rows+='<td style="font-size:8px;">'+(r?r.company:dash)+'</td>';
      });
      rows+='</tr>';

      rows+='<tr class="s44-rcpt-del">';
      rows+='<th class="s44-row-label s44-sub-label">إذن التسليم</th>';
      pageItems.forEach(function(n){
        const r=receiptsByItem[n][ri];
        rows+='<td>'+(r?r.deliveryNo:dash)+'</td>';
      });
      rows+='</tr>';

      rows+='<tr class="s44-rcpt-date">';
      rows+='<th class="s44-row-label s44-sub-label">التاريخ</th>';
      pageItems.forEach(function(n){
        const r=receiptsByItem[n][ri];
        rows+='<td style="font-size:8px;">'+(r?fmtDate(r.date):dash)+'</td>';
      });
      rows+='</tr>';

      // فاصل بين واردات متعددة
      if(ri<maxReceipts-1){
        rows+='<tr class="s44-divider"><th></th>'+pageItems.map(()=>'<td></td>').join('')+'</tr>';
      }
    }

    // فاصل قبل المنصرفات
    rows+='<tr class="s44-divider"><th></th>'+pageItems.map(()=>'<td></td>').join('')+'</tr>';

    // 3. المنصرفات اليومية
    datesInMonth.forEach(function(d){
      rows+='<tr class="s44-daily-row">';
      rows+='<th class="s44-row-label" style="font-size:8.5px;">'+fmtDate(d)+'</th>';
      pageItems.forEach(function(n){
        const q=(dailyOutMap[d]&&dailyOutMap[d][n])||0;
        rows+='<td>'+(q>0?q:dash)+'</td>';
      });
      rows+='</tr>';
    });
    if(!datesInMonth.length){
      rows+='<tr class="s44-daily-row"><th class="s44-row-label" style="color:#999;">لا توجد منصرفات</th>';
      pageItems.forEach(()=>{rows+='<td>'+dash+'</td>';});
      rows+='</tr>';
    }

    // فاصل
    rows+='<tr class="s44-divider"><th></th>'+pageItems.map(()=>'<td></td>').join('')+'</tr>';

    // 4. إجمالي المنصرف
    rows+='<tr class="s44-total-out">';
    rows+='<th class="s44-row-label">إجمالي المنصرف</th>';
    pageItems.forEach(function(n){
      const r=inv.items.find(x=>x.name===n);
      rows+='<td>'+(r?r.out:0)+'</td>';
    });
    rows+='</tr>';

    // 5. الكمية المتبقية
    rows+='<tr class="s44-balance">';
    rows+='<th class="s44-row-label">الكمية المتبقية</th>';
    pageItems.forEach(function(n){
      const r=inv.items.find(x=>x.name===n);
      const bal=r?r.balance:0;
      const c=bal<=0?'#B5302A':(bal<=LOW_STOCK_THRESHOLD?'#B7950B':'#1A7A4A');
      rows+='<td style="color:'+c+';">'+bal+'</td>';
    });
    rows+='</tr>';

    // === بناء الصفحة ===
    let pg='<div class="a4-page" style="min-height:0;padding:10mm 8mm;">';
    pg+='<div class="a4-header">';
    pg+='<div><h1>📋 صحة 44 — الجرد الشهري — '+monthLabel+'</h1>';
    pg+='<div class="a4-sub">صيدلية نفقة الدولة خارجي | تاريخ الطباعة: '+today+'</div></div>';
    pg+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    pg+='</div>';

    // رأس الجدول مع أسماء الأصناف عمودياً
    pg+='<table class="s44-table"><thead><tr>';
    pg+='<th class="s44-corner">البيان \\ الصنف</th>';
    pageItems.forEach(function(n){
      pg+='<th class="s44-item-th"><div class="s44-item-text">'+n+'</div></th>';
    });
    pg+='</tr></thead><tbody>'+rows+'</tbody></table>';

    if(isLast){
      pg+='<div class="a4-sign-row" style="margin-top:28px;">';
      pg+='<div class="a4-sign-box"><div class="a4-sign-line">صاحب العهدة</div></div>';
      pg+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      pg+='<div class="a4-sign-box"><div class="a4-sign-line">مدير المستشفى</div></div>';
      pg+='</div>';
    }
    pg+='<div class="a4-footer"><span>عدد الأصناف: '+itemNames.length+'</span><span>'+today+'</span></div>';
    pg+='</div>';
    html+=pg;
  });

  showA4PrintPreview(html); // بالطول (Portrait)
}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT RECEIPTS (الوارد) — A4 موحّد ═══════════════════════════
// ═══════════════════════════════════════════════════════════════
function printReceiptsA4(){
  const filtered=S.receipts.filter(r=>getMonthKey(r.date)===S_receiptMonth);
  if(!filtered.length){toast('لا توجد واردات في هذا الشهر للطباعة','error');return;}
  const sorted=[...filtered];
  const ROWS_PER_PAGE=26;
  const pages=[];
  for(let i=0;i<sorted.length;i+=ROWS_PER_PAGE){pages.push(sorted.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  const monthLabel=rcptMonthLabel(S_receiptMonth);
  let totalQty=0;sorted.forEach(r=>totalQty+=(r.qty||0));
  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(r,i){
      let tr='<tr>';
      tr+='<td>'+(pageIdx*ROWS_PER_PAGE+i+1)+'</td>';
      tr+='<td class="a4-name-cell">'+r.itemName+'</td>';
      tr+='<td>'+r.qty+'</td>';
      tr+='<td>'+(r.company||'\u2014')+'</td>';
      tr+='<td>'+(r.deliveryNo||'\u2014')+'</td>';
      tr+='<td>'+(r.orderNo||'\u2014')+'</td>';
      tr+='<td>'+fmtDate(r.date)+'</td>';
      tr+='</tr>';
      return tr;
    }).join('');
    let totalRowHtml='';
    if(isLastPage){
      totalRowHtml='<tr class="a4-total-row"><td colspan="2">الإجمالي</td><td>'+totalQty+'</td><td colspan="4"></td></tr>';
    }
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-sign-row">';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">أمين المخزن</div></div>';
      signHtml+='<div class="a4-sign-box"><div class="a4-sign-line">مدير الصيادلة</div></div>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page">';
    page+='<div class="a4-header">';
    page+='<div><h1>📥 سجل الوارد — '+monthLabel+'</h1>';
    page+='<div class="a4-sub">نظام صرف الأدوية | تاريخ الطباعة: '+today+'</div></div>';
    page+='<div class="a4-page-num">صفحة '+(pageIdx+1)+' من '+pages.length+'</div>';
    page+='</div>';
    page+='<table class="a4-table"><thead><tr>';
    page+='<th style="width:28px;">#</th>';
    page+='<th class="a4-name-col">الصنف</th>';
    page+='<th>الكمية</th>';
    page+='<th>الشركة</th>';
    page+='<th>إذن التسليم</th>';
    page+='<th>أمر التوريد</th>';
    page+='<th>التاريخ</th>';
    page+='</tr></thead><tbody>'+rowsHtml+totalRowHtml+'</tbody></table>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد عمليات الوارد: '+sorted.length+'</span><span>'+today+'</span></div>';
    page+='</div>';
    html+=page;
  });
  showA4PrintPreview(html);
}

function exportMonthlyReportExcel(){
  const mk=document.getElementById('mrMonthSel').value;
  const inv=S.inventory[mk];
  if(!inv||!inv.items.length){toast('لا توجد بيانات للتصدير','error');return;}
  const sorted=[...inv.items].sort((a,b)=>a.name.localeCompare(b.name,'ar'));
  const wb=XLSX.utils.book_new();
  const [y,mo]=mk.split('-');
  const monthNames=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  const monthLabel=`${monthNames[parseInt(mo)-1]} ${y}`;

  let grandTotal=0;
  const data=sorted.map((r,i)=>{
    const item=S.items.find(it=>it.name===r.name);
    const price=item?(item.price||0):0;
    const value=price*r.balance;
    grandTotal+=value;
    return {
      'm': i+1,
      'اسم الصنف': r.name,
      'رصيد أول المدة': r.opening,
      'الوارد': r.in,
      'المنصرف': r.out,
      'الرصيد (الباقي)': r.balance,
      'سعر الوحدة': price||'',
      'إجمالي القيمة': price>0?value:''
    };
  });
  data.push({
    'm':'الإجمالي',
    'اسم الصنف':'',
    'رصيد أول المدة': sorted.reduce((s,r)=>s+(r.opening||0),0),
    'الوارد': sorted.reduce((s,r)=>s+r.in,0),
    'المنصرف': sorted.reduce((s,r)=>s+r.out,0),
    'الرصيد (الباقي)': sorted.reduce((s,r)=>s+r.balance,0),
    'سعر الوحدة': '',
    'إجمالي القيمة': grandTotal
  });

  const ws=XLSX.utils.json_to_sheet(data,{header:['m','اسم الصنف','رصيد أول المدة','الوارد','المنصرف','الرصيد (الباقي)','سعر الوحدة','إجمالي القيمة']});
  ws['!cols']=[{wch:5},{wch:35},{wch:16},{wch:12},{wch:12},{wch:16},{wch:14},{wch:18}];
  ws['!views']=[{rightToLeft:true}];
  XLSX.utils.book_append_sheet(wb,ws,`جرد_شهري_${mk}`);
  XLSX.writeFile(wb,`الجرد_الشهري_${mk}.xlsx`);
  toast('✓ تم تصدير الجرد الشهري','success');
}

// ═══════════════════════════════════════════════════════════════
// ══ DELETE FULL DAY ═══════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function openDeleteDayModal(){
  const day=S.activeDay||S.date;
  const data=S.daily[day]||[];
  if(!data.length){toast('لا توجد بيانات لهذا اليوم لحذفها','error');return;}
  const allItems=getItems(data);
  const tot=data.reduce((s,r)=>s+Object.values(r.items).reduce((a,b)=>a+b,0),0);
  document.getElementById('deleteDayTitle').textContent=`حذف يومية ${fmtDate(day)}`;
  document.getElementById('deleteDayInfo').innerHTML=`سيتم حذف <strong>${data.length} مريض</strong> · ${allItems.length} صنف · ${tot} وحدة<br><span style="color:var(--crimson);font-size:12px;">⚠️ هذا الإجراء لا يمكن التراجع عنه — سيتم استرجاع الكميات للمخزون</span>`;
  document.getElementById('deleteDayConfirmInput').value='';
  document.getElementById('deleteDayConfirmBtn').disabled=true;
  document.getElementById('deleteDayConfirmBtn').style.cssText='background:#ccc;color:#999;cursor:not-allowed;padding:10px 22px;font-size:14px;border:none;';
  document.getElementById('deleteDayModal').classList.add('open');
  setTimeout(()=>document.getElementById('deleteDayConfirmInput').focus(),200);
}
function onDeleteDayInput(){
  const v=document.getElementById('deleteDayConfirmInput').value.trim();
  const btn=document.getElementById('deleteDayConfirmBtn');
  if(v==='حذف'){
    btn.disabled=false;
    btn.style.cssText='background:var(--crimson);color:white;cursor:pointer;padding:10px 22px;font-size:14px;border:none;border-radius:var(--radius2);font-family:Tajawal,sans-serif;font-weight:700;';
  } else {
    btn.disabled=true;
    btn.style.cssText='background:#ccc;color:#999;cursor:not-allowed;padding:10px 22px;font-size:14px;border:none;';
  }
}
function executeDeleteDay(){
  const day=S.activeDay||S.date;
  const data=S.daily[day]||[];
  if(!data.length){closeModal('deleteDayModal');return;}
  // Revert stock and inventory for all patients
  data.forEach(row=>{
    // Restore stock
    Object.entries(row.items).forEach(([itemName,qty])=>{
      const it=S.items.find(i=>i.name===itemName);
      if(it)it.stock=(it.stock||0)+qty;
    });
    // Revert inventory
    updateInventoryOut(day, row.items, true);
  });
  // Delete the day
  delete S.daily[day];
  // Switch to another day if available
  const remaining=Object.keys(S.daily).sort().reverse();
  if(remaining.length){S.activeDay=remaining[0];}
  else{S.activeDay=S.date;}
  save();pushDailyDayToCloud(day);renderDaily();updateStats();renderInventory();renderItemsGrid();
  closeModal('deleteDayModal');
  toast(`✓ تم حذف يومية ${fmtDate(day)} بالكامل واسترجاع الكميات للمخزون`,'success');
}

function closeModal(id){document.getElementById(id).classList.remove('open');}
function fmtDate(d){if(!d)return'';try{return new Date(d+'T00:00:00').toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});}catch(e){return d;}}
function hl(text,q){if(!q)return text;return text.replace(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')})`, 'g'),'<mark>$1</mark>');}
function hlAc(items,idx){items.forEach((el,i)=>el.classList.toggle('selected',i===idx));}
function ec(s){return encodeURIComponent(s||'');}
function dc(s){try{return decodeURIComponent(s||'');}catch(e){return s||'';}}

// ═══════════════════════════════════════════════════════════════
// ══ DIRECT ADD PATIENT TO DB ══════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function openAddPatientDBModal(){
  document.getElementById('addDBName').value='';
  document.getElementById('addDBId').value='';
  document.getElementById('addPatientDBModal').classList.add('open');
  setTimeout(()=>document.getElementById('addDBName').focus(),100);
}
function confirmAddPatientDB(){
  const name=document.getElementById('addDBName').value.trim();
  const id=document.getElementById('addDBId').value.trim();
  if(!name){toast('أدخل اسم المريض','error');return;}
  const ex=S.patients.findIndex(p=>p.name===name||(id&&p.id===id));
  if(ex>=0){toast('المريض موجود مسبقاً في قاعدة البيانات','error');return;}
  S.patients.push({name,id});
  save();renderPatientsDB();closeModal('addPatientDBModal');
  toast(`✓ تم تسجيل "${name}" في قاعدة البيانات`,'success');
}

// ═══════════════════════════════════════════════════════════════
// ══ STOCK ALERTS (Red=Zero, Yellow=Low) ═══════════════════════
// ═══════════════════════════════════════════════════════════════
const LOW_STOCK_THRESHOLD = 10;

function playAlertSound(type){
  try{
    const ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(type==='red'){
      // Double urgent beep for zero stock
      [0, 0.25].forEach(offset=>{
        const osc=ctx.createOscillator(); const gain=ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value=880; gain.gain.setValueAtTime(0.4,ctx.currentTime+offset);
        gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+offset+0.18);
        osc.start(ctx.currentTime+offset); osc.stop(ctx.currentTime+offset+0.2);
      });
    } else {
      // Single soft beep for low stock
      const osc=ctx.createOscillator(); const gain=ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value=520; gain.gain.setValueAtTime(0.25,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.3);
      osc.start(); osc.stop(ctx.currentTime+0.32);
    }
  }catch(e){}
}

function checkAndAlertStock(changedItems){
  let hasZero=false, hasLow=false;
  const zeroList=[], lowList=[];
  (changedItems||S.items).forEach(it=>{
    const item=typeof it==='string'?S.items.find(i=>i.name===it):it;
    if(!item)return;
    if((item.stock||0)<=0){hasZero=true;zeroList.push(item.name);}
    else if((item.stock||0)<=LOW_STOCK_THRESHOLD){hasLow=true;lowList.push(item.name+'('+item.stock+')');}
  });
  if(hasZero){
    playAlertSound('red');
    toast('🔴 نفد المخزون: '+zeroList.slice(0,3).join(' | ')+( zeroList.length>3?` و ${zeroList.length-3} أخرى`:''),'error');
  }
  if(hasLow){
    playAlertSound('yellow');
    setTimeout(()=>toast('🟡 مخزون منخفض: '+lowList.slice(0,3).join(' | ')+( lowList.length>3?` و ${lowList.length-3} أخرى`:''),'info'),hasZero?600:0);
  }
  renderStockAlertBanner();
}

function renderStockAlertBanner(){
  const zeroItems=S.items.filter(i=>(i.stock||0)<=0);
  const lowItems=S.items.filter(i=>(i.stock||0)>0&&(i.stock||0)<=LOW_STOCK_THRESHOLD);
  let html='';
  if(zeroItems.length) html+=`<div class="alert-banner red">🔴 نفد المخزون (${zeroItems.length} صنف): ${zeroItems.map(i=>i.name).slice(0,4).join(' | ')}${zeroItems.length>4?' ...':''}</div>`;
  if(lowItems.length) html+=`<div class="alert-banner yellow">🟡 مخزون منخفض (${lowItems.length} صنف): ${lowItems.map(i=>i.name+' ('+i.stock+')').slice(0,4).join(' | ')}${lowItems.length>4?' ...':''}</div>`;
  ['stockAlertBanner','invAlertBanner'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=html;});
}

function toast(msg,type='info',ms){
  const tc=document.getElementById('toastContainer');const icons={success:'✓',error:'✕',info:'ℹ'};
  const el=document.createElement('div');el.className=`toast ${type}`;
  el.innerHTML=`<span>${icons[type]||'ℹ'}</span> ${msg}`;tc.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transform='translateX(-16px)';el.style.transition='.3s';setTimeout(()=>el.remove(),300);},ms||3200);
}

// ═══════════════════════════════════════════════════════════════
// ══ PRINT ALL DAILY PAGES ═════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
// ══ PRINT SINGLE PATIENT RECEIPT — إيصال صرف فردي ═══════════════
// ═══════════════════════════════════════════════════════════════
function buildPatientReceiptHtml(row,dateLabel,fieldLabel){
  fieldLabel=fieldLabel||'التاريخ:';
  const itemNames=Object.keys(row.items||{}).filter(n=>(row.items[n]||0)>0);
  const today=new Date().toLocaleDateString('ar-EG');
  const now=new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
  const fmtNum=function(v){return (v||0).toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2});};

  let grandTotal=0;
  const rowsHtml=itemNames.map(function(n,i){
    const qty=row.items[n]||0;
    const itemObj=S.items.find(it=>it.name===n);
    const price=itemObj?(itemObj.price||0):0;
    const itemCode=(row.itemCodes&&row.itemCodes[n])||(itemObj&&itemObj.code)||'—';
    const lineTotal=price*qty;
    grandTotal+=lineTotal;
    return '<tr><td>'+(i+1)+'</td><td class="a4-name-cell">'+escHtml(n)+'</td><td>'+escHtml(itemCode)+'</td><td>'+qty+'</td><td>'+fmtNum(price)+'</td><td>'+fmtNum(lineTotal)+'</td></tr>';
  }).join('');

  let html='<div class="a4-page a4-page-bw" style="max-width:148mm;min-height:0;margin:0 auto;">';
  html+='<div style="text-align:center;border-bottom:3px double #000;padding-bottom:10px;margin-bottom:14px;">';
  html+='<div style="font-size:19px;font-weight:900;">💊 نظام صرف الأدوية</div>';
  html+='<div style="font-size:14px;font-weight:700;margin-top:4px;">إيصال صرف دواء</div>';
  html+='</div>';

  html+='<table style="width:100%;border-collapse:collapse;margin-bottom:14px;font-size:13px;">';
  html+='<tr><td style="padding:4px 0;font-weight:700;width:90px;">اسم المريض:</td><td style="padding:4px 0;">'+row.patientName+'</td></tr>';
  html+='<tr><td style="padding:4px 0;font-weight:700;">الرقم القومي:</td><td style="padding:4px 0;">'+(row.patientId||'\u2014')+'</td></tr>';
  html+='<tr><td style="padding:4px 0;font-weight:700;">'+fieldLabel+'</td><td style="padding:4px 0;">'+dateLabel+'</td></tr>';
  html+='</table>';

  html+='<table class="a4-table a4-table-bw"><thead><tr>';
  html+='<th style="width:24px;">#</th><th class="a4-name-col">الصنف</th><th>كود الصنف</th><th>الكمية</th><th>سعر الوحدة</th><th>الإجمالي</th>';
  html+='</tr></thead><tbody>'+(rowsHtml||'<tr><td colspan="6" style="text-align:center;color:#777;">لا توجد أصناف مسجلة</td></tr>');
  if(itemNames.length){
    html+='<tr class="a4-total-row"><td colspan="5">الإجمالي الكلي</td><td>'+fmtNum(grandTotal)+'</td></tr>';
  }
  html+='</tbody></table>';

  html+='<div class="a4-sign-row" style="margin-top:40px;">';
  html+='<div class="a4-sign-box"><div class="a4-sign-line">توقيع المريض / المستلم</div></div>';
  html+='<div class="a4-sign-box"><div class="a4-sign-line">توقيع الصيدلي</div></div>';
  html+='</div>';

  html+='<div class="a4-footer"><span>تاريخ الطباعة: '+today+' '+now+'</span><span>احتفظ بهذا الإيصال</span></div>';
  html+='</div>';
  return html;
}

// فاتورة مريض موحدة لعدة شهور — كل شهر بجدول منفصل بأصنافه وكمياته (مش مجموع مدموج في رقم واحد)
// monthsData: [{monthKey, items:{name:qty}}, ...] بترتيب الشهور المطلوب عرضها
function buildPatientMultiMonthReceiptHtml(patientName,patientId,monthsData,opts){
  opts=opts||{};
  const today=new Date().toLocaleDateString('ar-EG');
  const now=new Date().toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'});
  const fmtNum=function(v){return (v||0).toLocaleString('ar-EG',{minimumFractionDigits:2,maximumFractionDigits:2});};
  const monthsWithData=monthsData.filter(md=>Object.keys(md.items||{}).some(n=>(md.items[n]||0)>0));

  let grandTotal=0;
  let sectionsHtml='';
  monthsWithData.forEach(function(md){
    const itemNames=Object.keys(md.items).filter(n=>(md.items[n]||0)>0);
    let monthTotal=0;
    const rowsHtml=itemNames.map(function(n,i){
      const qty=md.items[n]||0;
      const itemObj=S.items.find(it=>it.name===n);
      const price=itemObj?(itemObj.price||0):0;
      const lineTotal=price*qty;
      monthTotal+=lineTotal;
      return '<tr><td>'+(i+1)+'</td><td class="a4-name-cell">'+n+'</td><td>'+qty+'</td><td>'+fmtNum(price)+'</td><td>'+fmtNum(lineTotal)+'</td></tr>';
    }).join('');
    grandTotal+=monthTotal;
    sectionsHtml+='<div style="margin-top:16px;margin-bottom:6px;font-weight:900;font-size:13.5px;background:#eee;padding:6px 10px;border-right:4px solid #000;">📅 '+monthKeyLabel(md.monthKey)+'</div>';
    sectionsHtml+='<table class="a4-table a4-table-bw"><thead><tr>';
    sectionsHtml+='<th style="width:24px;">#</th><th class="a4-name-col">الصنف</th><th>الكمية</th><th>سعر الوحدة</th><th>الإجمالي</th>';
    sectionsHtml+='</tr></thead><tbody>'+rowsHtml;
    sectionsHtml+='<tr class="a4-total-row"><td colspan="4">إجمالي '+monthKeyLabel(md.monthKey)+'</td><td>'+fmtNum(monthTotal)+'</td></tr>';
    sectionsHtml+='</tbody></table>';
  });

  const monthsLabel=monthsWithData.map(md=>monthKeyLabel(md.monthKey)).join(' + ')||'—';

  let html='<div class="a4-page a4-page-bw" style="max-width:148mm;min-height:0;margin:0 auto;">';
  html+='<div style="text-align:center;border-bottom:3px double #000;padding-bottom:10px;margin-bottom:14px;">';
  html+='<div style="font-size:19px;font-weight:900;">💊 نظام صرف الأدوية</div>';
  html+='<div style="font-size:14px;font-weight:700;margin-top:4px;">'+(opts.title||'إيصال صرف دواء — عدة شهور')+'</div>';
  html+='</div>';

  html+='<table style="width:100%;border-collapse:collapse;margin-bottom:6px;font-size:13px;">';
  html+='<tr><td style="padding:4px 0;font-weight:700;width:90px;">اسم المريض:</td><td style="padding:4px 0;">'+patientName+'</td></tr>';
  html+='<tr><td style="padding:4px 0;font-weight:700;">الرقم القومي:</td><td style="padding:4px 0;">'+(patientId||'\u2014')+'</td></tr>';
  html+='<tr><td style="padding:4px 0;font-weight:700;">الشهور:</td><td style="padding:4px 0;">'+monthsLabel+'</td></tr>';
  (opts.extraRows||[]).forEach(function(r){html+='<tr><td style="padding:4px 0;font-weight:700;">'+r[0]+'</td><td style="padding:4px 0;">'+r[1]+'</td></tr>';});
  html+='</table>';

  html+=sectionsHtml||'<div style="text-align:center;color:#777;padding:20px 0;">لا توجد أصناف مسجلة في الشهور المختارة</div>';

  if(monthsWithData.length>1){
    html+='<div style="margin-top:14px;text-align:left;font-weight:900;font-size:14.5px;border-top:2px solid #000;padding-top:8px;">الإجمالي الكلي لكل الشهور: '+fmtNum(grandTotal)+'</div>';
  }

  html+='<div class="a4-sign-row" style="margin-top:32px;">';
  html+='<div class="a4-sign-box"><div class="a4-sign-line">توقيع المريض / المستلم</div></div>';
  html+='<div class="a4-sign-box"><div class="a4-sign-line">توقيع الصيدلي</div></div>';
  html+='</div>';

  html+='<div class="a4-footer"><span>تاريخ الطباعة: '+today+' '+now+'</span><span>احتفظ بهذا الإيصال</span></div>';
  html+='</div>';
  return html;
}

function openDailyInvoices(){
  const day=S.activeDay||S.date;
  const rows=S.daily[day]||[];
  const host=document.getElementById('dailyInvoicesContent');
  if(!rows.length){host.innerHTML='<div class="no-data">لا توجد فواتير في اليومية المحددة.</div>';}
  else{
    host.innerHTML='<div style="margin-bottom:12px;font-weight:800;color:var(--teal);">فواتير يوم '+escHtml(fmtDate(day))+' — عدد الفواتير: '+rows.length+'</div>'+rows.map((row,idx)=>{
      const receipt=buildPatientReceiptHtml(row,fmtDate(day));
      return '<section style="border:1px solid var(--border);border-radius:12px;padding:12px;margin-bottom:14px;background:var(--white);"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;"><strong>'+escHtml(row.patientName||'بدون اسم')+'</strong><button class="btn btn-sm btn-outline" onclick="printPatientReceiptA4(&quot;'+day+'&quot;,'+idx+')">🖨 طباعة الفاتورة</button></div><div class="daily-invoice-preview">'+receipt+'</div></section>';
    }).join('');
  }
  document.getElementById('dailyInvoicesModal').classList.add('open');
}

function printPatientReceiptA4(day,idx,fromArchive){
  const source=fromArchive?S.archive:S.daily;
  const row=(source[day]||[])[idx];
  if(!row){toast('تعذر إيجاد بيانات المريض','error');return;}
  showA4PrintPreview(buildPatientReceiptHtml(row,fmtDate(day)));
}

// بتطبع فواتير كل مرضى اليومية دفعة واحدة، فاتورة كل مريض في صفحة منفصلة
function printAllPatientReceiptsA4(day,fromArchive){
  const d=day||S.activeDay||S.date;
  const source=fromArchive?S.archive:S.daily;
  const rows=source[d]||[];
  if(!rows.length){toast('لا توجد فواتير لطباعتها في هذه اليومية','error');return;}
  const dateLabel=fmtDate(d);
  const html=rows.map(row=>buildPatientReceiptHtml(row,dateLabel)).join('');
  showA4PrintPreview(html);
  toast('✓ جاري تجهيز '+rows.length+' فاتورة للطباعة','success');
}

function printAllDaily(){
  const ad=S.activeDay||S.date;
  const data=S.daily[ad]||[];
  if(!data.length){toast('لا توجد بيانات للطباعة','error');return;}

  // عدّل النص ده لو عايز تغيّر اسم/نوع الصيدلية الظاهر في الطباعة
  const PHARMACY_LABEL='صيدلية نفقة دولة خارجي';

  const allItems=getItems(data);
  const totals={};
  allItems.forEach(n=>totals[n]=0);
  data.forEach(row=>{allItems.forEach(n=>{totals[n]+=(row.items[n]||0);});});

  // أعمدة ثابتة النسبة (م / اسم المريض / الرقم القومي) وباقي العرض بيتقسم بالتساوي
  // على كل أصناف اليوم كنسبة مئوية من عرض الورقة، عشان الجدول يتلائم مع A4 بالظبط
  // مهما كان عدد الأصناف، من غير ما يتقص أو يخرج برا حدود الورقة.
  const FIXED_NUM_PCT=3,FIXED_NAME_PCT=16,FIXED_ID_PCT=11;
  const itemCount=allItems.length||1;
  const itemColPct=((100-(FIXED_NUM_PCT+FIXED_NAME_PCT+FIXED_ID_PCT))/itemCount).toFixed(3);

  // كل ما عدد الأصناف يزيد، بنصغّر الخط شوية عشان اسم الصنف الطويل ميدخلش
  // في العمود اللي جنبه — وبنحافظ على ارتفاع رأس الجدول صغير نسبيًا عشان
  // الصفحة كلها (25 اسم + الجدول) تتلائم فعليًا مع ارتفاع ورقة A4 الحقيقي
  let rotFontSize=8,cellFontSize=9,headHeight=70;
  if(itemCount>40){rotFontSize=6;cellFontSize=7.5;headHeight=80;}
  else if(itemCount>28){rotFontSize=6.5;cellFontSize=8;headHeight=76;}
  else if(itemCount>18){rotFontSize=7;cellFontSize=8.5;headHeight=73;}
  const longestNameLen=allItems.reduce((m,n)=>Math.max(m,n.length),0);
  if(longestNameLen>26)headHeight=Math.max(headHeight,86);

  const ROWS_PER_PAGE=25;
  const pages=[];
  for(let i=0;i<data.length;i+=ROWS_PER_PAGE){pages.push(data.slice(i,i+ROWS_PER_PAGE));}
  if(!pages.length)pages.push([]);
  const today=new Date().toLocaleDateString('ar-EG');
  const dateParts=ad.split('-'); // yyyy-mm-dd
  const dateLabel=(dateParts.length===3)?(dateParts[0]+'/'+dateParts[1]+'/'+dateParts[2]):fmtDate(ad);

  let html='';
  pages.forEach(function(pageRows,pageIdx){
    const isLastPage=pageIdx===pages.length-1;
    const rowsHtml=pageRows.map(function(row,i){
      let tr='<tr>';
      tr+='<td>'+(pageIdx*ROWS_PER_PAGE+i+1)+'</td>';
      tr+='<td class="a4-name-cell">'+row.patientName+'</td>';
      tr+='<td>'+(row.patientId||'\u2014')+'</td>';
      allItems.forEach(function(n){
        const q=row.items[n]||0;
        tr+='<td style="font-size:'+cellFontSize+'px;">'+(q?q:'\u2014')+'</td>';
      });
      tr+='</tr>';
      return tr;
    }).join('');
    let totalRowHtml='';
    if(isLastPage){
      totalRowHtml='<tr class="a4-total-row"><td colspan="2">الإجمالي</td><td></td>';
      allItems.forEach(function(n){totalRowHtml+='<td style="font-size:'+cellFontSize+'px;">'+totals[n]+'</td>';});
      totalRowHtml+='</tr>';
    }
    let signHtml='';
    if(isLastPage){
      signHtml='<div class="a4-daily-sign-line">';
      signHtml+='<span>توقيع الصيدلي المسؤول: ______________________</span>';
      signHtml+='<span>الختم:</span>';
      signHtml+='</div>';
    }
    let page='<div class="a4-page a4-page-bw a4-daily-handwriting" style="width:auto;min-width:277mm;min-height:0;padding:6mm 10mm;font-size:'+cellFontSize+'px;">';
    page+='<div class="a4-daily-band"><div class="icon-badge">💊</div><h1>يومية صرف صيدلية</h1></div>';
    page+='<div class="a4-daily-meta-row"><span>التاريخ: '+dateLabel+'</span><span>'+PHARMACY_LABEL+'</span></div>';
    page+='<table class="a4-table a4-table-bw a4-table-vertical" style="table-layout:fixed;"><thead><tr>';
    page+='<th style="width:'+FIXED_NUM_PCT+'%;font-size:'+cellFontSize+'px;">م</th>';
    page+='<th class="a4-name-col" style="width:'+FIXED_NAME_PCT+'%;font-size:'+cellFontSize+'px;">اسم المريض</th>';
    page+='<th style="width:'+FIXED_ID_PCT+'%;font-size:'+cellFontSize+'px;">الرقم القومي</th>';
    allItems.forEach(function(n){page+='<th class="item-col-v" style="width:'+itemColPct+'%;height:'+headHeight+'px;"><span class="rot" style="font-size:'+rotFontSize+'px;">'+n+'</span></th>';});
    page+='</tr></thead><tbody>'+rowsHtml+totalRowHtml+'</tbody></table>';
    page+=signHtml;
    page+='<div class="a4-footer"><span>عدد المرضى: '+data.length+'</span><span>صفحة '+(pageIdx+1)+' من '+pages.length+' | تاريخ الطباعة: '+today+'</span></div>';
    page+='</div>';
    html+=page;
  });

  showA4PrintPreview(html, true);
}

// تنبيه القرار المباشر في صفحة الإدخال
['patientName','patientId'].forEach(function(id){
  const el=document.getElementById(id);if(el)el.addEventListener('input',tryAutofillDecision);
});
['patientName','patientId','decisionNo','decisionDate'].forEach(function(id){
  const el=document.getElementById(id);if(el)el.addEventListener('input',updateDecisionAlert);
});
(function(){const el=document.getElementById('decisionNo');if(el)el.addEventListener('blur',function(){setTimeout(fillFromTypedDecision,150);});})();
(function(){const g=document.getElementById('globalDate');if(g)g.addEventListener('change',updateDecisionAlert);})();

// Keyboard shortcuts
document.addEventListener('keydown',e=>{
  if(e.altKey&&e.key==='1')showPage('entry');
  if(e.altKey&&e.key==='2')showPage('daily');
  if(e.altKey&&e.key==='3')showPage('items');
  if(e.altKey&&e.key==='4')showPage('receipts');
  if(e.altKey&&e.key==='5')showPage('inventory');
  if(e.altKey&&e.key==='6')showPage('archive');
  if(e.altKey&&e.key==='7')showPage('patients');
  if(e.altKey&&e.key==='8')showPage('backup');
  if(e.ctrlKey&&e.key==='s'){e.preventDefault();manualSave();}
  if(e.ctrlKey&&e.key==='p'){e.preventDefault();if(document.getElementById('pmModal').classList.contains('open')){PM.print();}else{toast('💡 استخدم أزرار الطباعة في كل صفحة لفتح نظام الطباعة','info');}}
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){
    const entryPage=document.getElementById('page-entry');
    if(entryPage&&entryPage.classList.contains('active')){
      e.preventDefault();
      transferToDaily();
    }
  }
});
document.querySelectorAll('.modal-overlay').forEach(ov=>ov.addEventListener('click',e=>{
  if(e.target===ov){
    ov.classList.remove('open');
    if(ov.id==='editPatientModal')document.querySelector('#editPatientModal .modal-title').textContent='✏️ تعديل بيانات المريض في اليومية';
    if(ov.id==='deleteDayModal'){document.getElementById('deleteDayConfirmInput').value='';document.getElementById('deleteDayConfirmBtn').disabled=true;}
  }
}));

// ═══════════════════════════════════════════════════════════════
// ══ DARK MODE ═════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════════
function toggleDarkMode(){
  const isDark=document.body.classList.toggle('dark-mode');
  localStorage.setItem('pharma_darkMode', isDark?'1':'0');
  updateDmButton(isDark);
}
function updateDmButton(isDark){
  const lbl=document.getElementById('dmLabel');
  const u=document.querySelector('#dmIcon use');
  if(lbl)lbl.textContent=isDark?'نهاري':'ليلي';
  if(u)u.setAttribute('href',isDark?'#i-sun':'#i-moon');
}
// تطبيق الوضع المحفوظ عند التحميل
(function(){
  const saved=localStorage.getItem('pharma_darkMode');
  if(saved==='1'){
    document.body.classList.add('dark-mode');
    // update button after DOM ready
    window.addEventListener('DOMContentLoaded',()=>updateDmButton(true));
  }
})();


// ═══ الثيمات ═══
const PH_THEMES=[["classic","كلاسيك","#0E6E8C","#C9A84C","#112240"],["emerald","زمردي","#0F8B6D","#D4A72C","#0B3D33"],["ocean","محيط","#0369A1","#F59E0B","#082F49"],["royal","ملكي","#6D3FC0","#F0B429","#2A1A52"],["rose","وردي","#C2255C","#E8B04C","#52183A"],["sunset","غروب","#C2570C","#EAB308","#40220D"],["graphite","جرافيت","#475569","#D4AF37","#22252C"]];
function applyTheme(n,save){
  if(!PH_THEMES.some(t=>t[0]===n))n='classic';
  document.body.setAttribute('data-theme',n);
  const t=PH_THEMES.find(x=>x[0]===n);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t[4];
  if(save){try{localStorage.setItem('pharma_theme',n);}catch(e){}}
  renderThemePop();
}
function applyStyle(n,save){
  if(n!=='classic')n='cine';
  document.body.setAttribute('data-style',n);
  if(save){try{localStorage.setItem('pharma_style',n);}catch(e){}}
  renderThemePop();
}
function renderThemePop(){
  const el=document.getElementById('themePop');if(!el)return;
  const cur=document.body.getAttribute('data-theme')||'classic';
  const sty=document.body.getAttribute('data-style')||'cine';
  el.innerHTML='<div class="tp-title">الستايل</div><div class="sty-row"><button class="'+(sty==='cine'?'on':'')+'" onclick="applyStyle(\'cine\',true)">سينمائي</button><button class="'+(sty==='classic'?'on':'')+'" onclick="applyStyle(\'classic\',true)">كلاسيك</button></div><div class="tp-title">الألوان</div><div class="tp-grid">'+PH_THEMES.map(t=>
   `<button class="tp-item${t[0]===cur?' on':''}" onclick="applyTheme('${t[0]}',true)"><span class="tp-sw" style="background:linear-gradient(135deg,${t[4]} 0 38%,${t[2]} 38% 72%,${t[3]} 72%)"></span><span>${t[1]}</span></button>`).join('')+
   '</div><div class="tp-note">الوضع الليلي بيشتغل مع أي ثيم</div>';
}
function toggleThemePop(e){e&&e.stopPropagation();document.getElementById('themePop').classList.toggle('open');}
document.addEventListener('click',e=>{const p=document.getElementById('themePop');if(p&&!e.target.closest('.theme-wrap'))p.classList.remove('open');});
(function(){let t='classic',y='cine';try{t=localStorage.getItem('pharma_theme')||'classic';y=localStorage.getItem('pharma_style')||'cine';}catch(e){}document.body.setAttribute('data-style',y==='classic'?'classic':'cine');applyTheme(t,false);})();

// ═══════════════════════════════════════════════════════════════
// ══ PWA: تسجيل الـ Service Worker (إضافي - لا يؤثر على منطق النظام) ══
// ═══════════════════════════════════════════════════════════════
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./sw.js').catch(()=>{ /* لو فشل، التطبيق يفضل شغال عادي أونلاين */ });
  });
}

// ═══════════════════════════════════════════════════════════════
// ══ الأوامر الصوتية (Voice Commands) ════════════════════════════
// إدخال المريض والأصناف والكميات بالصوت — يعمل في متصفحات Chrome
// (على الموبايل والكمبيوتر) التي تدعم Web Speech API
// ═══════════════════════════════════════════════════════════════
const VoiceEngine=(()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const supported=!!SR;
  const LANG='ar-EG';
  function speak(text){
    try{
      if(!('speechSynthesis' in window))return;
      window.speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(text);
      u.lang='ar-SA';u.rate=1;
      window.speechSynthesis.speak(u);
    }catch(e){}
  }
  function listenOnce({onInterim,onError,onEnd}){
    if(!supported){onError&&onError('unsupported');return null;}
    const rec=new SR();
    rec.lang=LANG;rec.interimResults=true;rec.maxAlternatives=1;rec.continuous=false;
    let finalTranscript='';
    rec.onresult=(e)=>{
      let interim='';
      for(let i=e.resultIndex;i<e.results.length;i++){
        const t=e.results[i][0].transcript;
        if(e.results[i].isFinal)finalTranscript+=t;
        else interim+=t;
      }
      if(onInterim)onInterim(interim||finalTranscript);
    };
    rec.onerror=(e)=>{onError&&onError(e.error);};
    rec.onend=()=>{onEnd&&onEnd(finalTranscript.trim());};
    try{rec.start();}catch(e){onError&&onError('start-failed');return null;}
    return rec;
  }
  return {supported,speak,listenOnce};
})();

// ── تطبيع النص العربي للمقارنة ──
function normalizeArabic(s){
  if(!s)return'';
  return s.trim()
    .replace(/[\u064B-\u0652\u0670]/g,'')
    .replace(/[إأآا]/g,'ا')
    .replace(/ى/g,'ي')
    .replace(/ة/g,'ه')
    .replace(/ؤ/g,'و')
    .replace(/ئ/g,'ي')
    .replace(/[^\u0600-\u06FF0-9a-zA-Z\s]/g,' ')
    .replace(/\s+/g,' ')
    .trim().toLowerCase();
}
function stripAlPrefix(s){
  return s.split(' ').map(w=>(w.startsWith('ال')&&w.length>3)?w.slice(2):w).join(' ');
}
function canonArabic(s){return stripAlPrefix(normalizeArabic(s));}

function convertArabicDigits(s){
  const map={'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9'};
  return s.replace(/[٠-٩]/g,d=>map[d]);
}

// ── كلمات الأرقام بالعامية المصرية/الفصحى ──
const ARABIC_NUM_WORDS={
  'صفر':0,'واحد':1,'واحده':1,'وحدة':1,'حبه':1,'حبة':1,
  'اتنين':2,'إثنين':2,'اثنين':2,'اتنان':2,'إتنين':2,'زوج':2,
  'تلاته':3,'تلاتة':3,'ثلاثه':3,'ثلاثة':3,
  'اربعه':4,'اربعة':4,'أربعة':4,
  'خمسه':5,'خمسة':5,
  'سته':6,'ستة':6,
  'سبعه':7,'سبعة':7,
  'تمانيه':8,'ثمانية':8,'تمانية':8,
  'تسعه':9,'تسعة':9,
  'عشره':10,'عشرة':10,
  'حداشر':11,'إحداشر':11,
  'اتناشر':12,'إتناشر':12,
  'تلتاشر':13,
  'اربتاشر':14,
  'خمستاشر':15,
  'ستاشر':16,
  'سبعتاشر':17,
  'تمنتاشر':18,
  'تسعتاشر':19,
  'عشرين':20
};

// ── استخراج الكمية واسم الصنف من عبارة واحدة ──
function extractQtyAndText(rawText){
  let t=convertArabicDigits(rawText.trim());
  const digitMatch=t.match(/\d+(\.\d+)?/);
  let qty=null,itemText=t;
  if(digitMatch){
    qty=parseFloat(digitMatch[0]);
    itemText=(t.slice(0,digitMatch.index)+' '+t.slice(digitMatch.index+digitMatch[0].length)).trim();
  } else {
    const norm=normalizeArabic(t);
    const words=norm.split(' ');
    for(let i=words.length-1;i>=0;i--){
      if(ARABIC_NUM_WORDS.hasOwnProperty(words[i])){
        qty=ARABIC_NUM_WORDS[words[i]];
        itemText=words.slice(0,i).concat(words.slice(i+1)).join(' ');
        break;
      }
    }
  }
  itemText=itemText.replace(/\s+/g,' ').trim();
  return {qty,itemText};
}

// ── تشابه نصي بين عبارتين (Dice coefficient على bigrams) ──
function bigrams(s){
  const n=canonArabic(s).replace(/\s+/g,'');
  const arr=[];
  for(let i=0;i<n.length-1;i++)arr.push(n.substr(i,2));
  return arr;
}
function textSimilarity(a,b){
  const ba=bigrams(a),bb=bigrams(b);
  if(!ba.length||!bb.length)return canonArabic(a)===canonArabic(b)?1:0;
  const mapB={};
  bb.forEach(g=>mapB[g]=(mapB[g]||0)+1);
  let matches=0;
  ba.forEach(g=>{if(mapB[g]>0){matches++;mapB[g]--;}});
  return (2*matches)/(ba.length+bb.length);
}
function findBestItemMatches(text,limit=4){
  const q=canonArabic(text);
  if(!q)return [];
  const scored=S.items.filter(it=>(it.stock||0)>0).map(it=>{
    const n=canonArabic(it.name);
    let score=textSimilarity(q,n);
    if(n.includes(q)||q.includes(n))score=Math.max(score,0.72);
    const qFirst=q.split(' ')[0],nFirst=n.split(' ')[0];
    if(qFirst&&nFirst&&qFirst===nFirst)score+=0.08;
    return {item:it,score};
  }).sort((a,b)=>b.score-a.score);
  return scored.slice(0,limit).filter(s=>s.score>0.28);
}

const VOICE_STOP_WORDS=['خلصت','خلاص','كفايه','كفاية','انتهيت','خلصنا','تمام كده'];
const VOICE_TRANSFER_WORDS=['رحل','رحّل','ترحيل','رحله','رحلها'];
function containsStopWord(norm){return VOICE_STOP_WORDS.some(w=>norm.includes(normalizeArabic(w)));}
function containsTransferWord(norm){return VOICE_TRANSFER_WORDS.some(w=>norm.includes(normalizeArabic(w)));}
function isTransferOnlyCommand(norm){return VOICE_TRANSFER_WORDS.some(w=>norm===normalizeArabic(w));}

// ── حالة معالج الإدخال الصوتي الكامل ──
let voiceWizard={step:'idle',active:false,currentRec:null,pendingCandidates:null,pendingQty:null};

function openVoiceWizard(){
  if(!VoiceEngine.supported){
    document.getElementById('voiceUnsupported').style.display='block';
    document.getElementById('voiceWizardBody').style.display='none';
  } else {
    document.getElementById('voiceUnsupported').style.display='none';
    document.getElementById('voiceWizardBody').style.display='block';
  }
  resetVoiceWizardUI();
  document.getElementById('voiceWizardModal').classList.add('open');
}
function closeVoiceWizard(){
  stopVoiceListening();
  document.getElementById('voiceWizardModal').classList.remove('open');
}
function resetVoiceWizardUI(){
  const existingName=(document.getElementById('patientName').value||'').trim();
  voiceWizard={step:existingName?'item':'name',active:false,currentRec:null,pendingCandidates:null,pendingQty:null};
  document.getElementById('voiceOrb').classList.remove('listening','disabled');
  document.getElementById('voiceStatus').textContent=existingName?'قول اسم الصنف والكمية، أو قول "خلصت" للإنهاء':'اضغط الميكروفون وقول اسم المريض';
  document.getElementById('voiceTranscript').innerHTML='&nbsp;';
  if(existingName){
    document.getElementById('voiceNamePreview').style.display='block';
    document.getElementById('voiceNamePreview').textContent='👤 '+existingName;
  } else {
    document.getElementById('voiceNamePreview').style.display='none';
  }
  document.getElementById('voiceCandidates').style.display='none';
  document.getElementById('voiceCandidates').innerHTML='';
  renderVoiceItemsList();
  document.getElementById('voiceHint').style.display='block';
  document.getElementById('voiceRestartBtn').style.display=existingName?'inline-flex':'none';
  document.getElementById('voiceFinishBtn').style.display=existingName?'inline-flex':'none';
  document.getElementById('voiceTransferBtn').style.display=(existingName&&S.currentItems.length)?'inline-flex':'none';
}
function restartVoiceWizard(){
  document.getElementById('patientName').value='';
  document.getElementById('patientId').value='';
  clearPatientFieldErrors();
  S.currentItems=[];renderCurrentItems();
  resetVoiceWizardUI();
}
function stopVoiceListening(){
  if(voiceWizard.currentRec){try{voiceWizard.currentRec.abort();}catch(e){}}
  voiceWizard.currentRec=null;voiceWizard.active=false;
  const orb=document.getElementById('voiceOrb');
  if(orb)orb.classList.remove('listening');
}
function voiceOrbTap(){
  if(!VoiceEngine.supported)return;
  if(voiceWizard.active){stopVoiceListening();document.getElementById('voiceStatus').textContent='تم الإيقاف — اضغط للاستمرار';return;}
  if(voiceWizard.step==='idle')voiceWizard.step='name';
  startVoiceTurn();
}
function startVoiceTurn(){
  if(!document.getElementById('voiceWizardModal').classList.contains('open'))return;
  voiceWizard.active=true;
  const orb=document.getElementById('voiceOrb');
  orb.classList.add('listening');
  document.getElementById('voiceTranscript').innerHTML='&nbsp;';
  document.getElementById('voiceStatus').textContent=voiceWizard.step==='name'?'🎤 بيسمعك... قول اسم المريض':'🎤 بيسمعك... قول اسم الصنف والكمية';
  voiceWizard.currentRec=VoiceEngine.listenOnce({
    onInterim:(txt)=>{document.getElementById('voiceTranscript').textContent=txt;},
    onError:(err)=>{
      orb.classList.remove('listening');voiceWizard.active=false;
      if(err==='no-speech')document.getElementById('voiceStatus').textContent='معنديش صوت... اضغط للمحاولة تاني';
      else if(err==='not-allowed'||err==='service-not-allowed')document.getElementById('voiceStatus').textContent='محتاج إذن استخدام الميكروفون من المتصفح';
      else if(err!=='aborted')document.getElementById('voiceStatus').textContent='حصل خطأ، اضغط للمحاولة تاني';
    },
    onEnd:(finalText)=>{
      orb.classList.remove('listening');voiceWizard.active=false;
      if(finalText)handleVoiceTranscript(finalText);
    }
  });
}
function handleVoiceTranscript(text){
  document.getElementById('voiceTranscript').textContent=text;
  if(voiceWizard.step==='name')handleVoiceName(text);
  else if(voiceWizard.step==='item')handleVoiceItemPhrase(text);
}
function handleVoiceName(text){
  const name=text.trim().replace(/^(اسم المريض|المريض)\s*/,'').trim();
  if(!name){document.getElementById('voiceStatus').textContent='معرفتش أسمع الاسم، اضغط وحاول تاني';return;}
  document.getElementById('patientName').value=name;
  onPatientNameInput();
  document.getElementById('voiceNamePreview').style.display='block';
  document.getElementById('voiceNamePreview').textContent='👤 '+name;
  VoiceEngine.speak('تمام، دلوقتي قول اسم الصنف والكمية');
  voiceWizard.step='item';
  document.getElementById('voiceStatus').textContent='قول اسم الصنف والكمية، أو قول "خلصت" للإنهاء';
  document.getElementById('voiceFinishBtn').style.display='inline-flex';
  document.getElementById('voiceRestartBtn').style.display='inline-flex';
  setTimeout(()=>startVoiceTurn(),700);
}
function handleVoiceItemPhrase(text){
  const norm=normalizeArabic(text);
  if(containsStopWord(norm)){
    finishVoiceAndReview();
    if(containsTransferWord(norm))setTimeout(()=>transferFromVoiceWizard(),400);
    return;
  }
  if(isTransferOnlyCommand(norm)){
    finishVoiceAndReview();
    setTimeout(()=>transferFromVoiceWizard(),400);
    return;
  }
  const {qty,itemText}=extractQtyAndText(text);
  if(!itemText){document.getElementById('voiceStatus').textContent='مسمعتش اسم صنف واضح، قول تاني';setTimeout(()=>startVoiceTurn(),600);return;}
  const matches=findBestItemMatches(itemText);
  if(!matches.length){
    document.getElementById('voiceStatus').textContent='مفيش صنف قريب من "'+itemText+'" في القايمة';
    VoiceEngine.speak('الصنف ده مش موجود في القايمة');
    setTimeout(()=>startVoiceTurn(),1200);
    return;
  }
  const best=matches[0],second=matches[1];
  const confident=best.score>=0.55&&(!second||best.score-second.score>=0.12);
  const finalQty=qty&&qty>0?qty:1;
  if(confident){
    addVoiceItem(best.item.name,finalQty);
    document.getElementById('voiceStatus').textContent='قول الصنف التاني، أو قول "خلصت"';
    setTimeout(()=>startVoiceTurn(),900);
  } else {
    voiceWizard.pendingQty=finalQty;
    voiceWizard.pendingCandidates=matches;
    showVoiceCandidates(matches);
  }
}
function showVoiceCandidates(matches){
  const wrap=document.getElementById('voiceCandidates');
  document.getElementById('voiceStatus').textContent='مش متأكد من الصنف — اختار الصح:';
  wrap.style.display='flex';
  wrap.innerHTML=matches.map(m=>`<button class="voice-candidate-btn" onclick="pickVoiceCandidate('${ec(m.item.name)}')">${m.item.name}</button>`).join('')
    +`<button class="voice-candidate-btn" style="border-color:var(--crimson);color:var(--crimson);" onclick="cancelVoiceCandidate()">✕ ولا واحد فيهم</button>`;
}
function pickVoiceCandidate(name){
  const d=dc(name);
  addVoiceItem(d,voiceWizard.pendingQty||1);
  document.getElementById('voiceCandidates').style.display='none';
  document.getElementById('voiceCandidates').innerHTML='';
  voiceWizard.pendingCandidates=null;voiceWizard.pendingQty=null;
  document.getElementById('voiceStatus').textContent='قول الصنف التاني، أو قول "خلصت"';
  setTimeout(()=>startVoiceTurn(),700);
}
function cancelVoiceCandidate(){
  document.getElementById('voiceCandidates').style.display='none';
  document.getElementById('voiceCandidates').innerHTML='';
  voiceWizard.pendingCandidates=null;voiceWizard.pendingQty=null;
  document.getElementById('voiceStatus').textContent='حاول قول اسم الصنف بشكل تاني';
  setTimeout(()=>startVoiceTurn(),600);
}
function addVoiceItem(itemName,qty){
  lastQtyMap[itemName]=qty;saveLastQtyMap();
  const ex=S.currentItems.findIndex(i=>i.itemName===itemName);
  if(ex>=0)S.currentItems[ex].qty+=qty;else S.currentItems.push({itemName,qty});
  renderCurrentItems();
  renderVoiceItemsList();
  VoiceEngine.speak('تمت إضافة '+itemName);
  toast(`🎤 تمت إضافة "${itemName}" × ${qty}`,'success');
}
function renderVoiceItemsList(){
  const wrap=document.getElementById('voiceItemsList');
  if(!wrap)return;
  if(!S.currentItems.length){wrap.innerHTML='';return;}
  wrap.innerHTML=S.currentItems.map((it,i)=>`<div class="voice-item-row"><span class="via">${it.itemName}</span><span><span class="vqty">${it.qty}</span><button class="btn btn-sm btn-danger" style="padding:3px 8px;font-size:11px;" onclick="removeCurrItem(${i});renderVoiceItemsList();">✕</button></span></div>`).join('');
}
function finishVoiceAndReview(){
  stopVoiceListening();
  document.getElementById('voiceStatus').textContent=S.currentItems.length?'✓ خلصت — راجع البيانات واضغط ترحيل':'محتاج تضيف صنف واحد على الأقل';
  document.getElementById('voiceHint').style.display='none';
  document.getElementById('voiceCandidates').style.display='none';
  document.getElementById('voiceFinishBtn').style.display='none';
  if(S.currentItems.length)document.getElementById('voiceTransferBtn').style.display='inline-flex';
}
function transferFromVoiceWizard(){
  const name=document.getElementById('patientName').value.trim();
  if(!name){toast('محتاج اسم المريض الأول','error');voiceWizard.step='name';document.getElementById('voiceStatus').textContent='قول اسم المريض';return;}
  if(!S.currentItems.length){toast('أضف صنف واحد على الأقل','error');return;}
  transferToDaily();
  VoiceEngine.speak('تم الترحيل بنجاح');
  closeVoiceWizard();
}

// ── نطق سريع لحقل واحد (زر الميكروفون بجانب اسم المريض أو اسم الصنف) ──
let dictateRec=null;
function dictateField(which){
  if(!VoiceEngine.supported){toast('المتصفح لا يدعم التعرف على الصوت — جرّب Chrome','error');return;}
  const btn=document.getElementById(which==='name'?'micBtnName':'micBtnItem');
  if(dictateRec){try{dictateRec.abort();}catch(e){}dictateRec=null;btn.classList.remove('listening');return;}
  btn.classList.add('listening');
  dictateRec=VoiceEngine.listenOnce({
    onInterim:(txt)=>{
      if(which==='name')document.getElementById('patientName').value=txt;
      else document.getElementById('itemSearch').value=txt;
    },
    onError:(err)=>{
      btn.classList.remove('listening');dictateRec=null;
      if(err!=='aborted'&&err!=='no-speech')toast('تعذّر التعرف على الصوت','error');
    },
    onEnd:(finalText)=>{
      btn.classList.remove('listening');dictateRec=null;
      if(!finalText)return;
      if(which==='name'){
        document.getElementById('patientName').value=finalText.trim();
        onPatientNameInput();
        document.getElementById('itemSearch').focus();
      } else {
        const {qty,itemText}=extractQtyAndText(finalText);
        const matches=findBestItemMatches(itemText||finalText);
        if(matches.length&&matches[0].score>=0.55){
          document.getElementById('itemSearch').value=matches[0].item.name;
          selItem=matches[0].item.name;
          document.getElementById('itemDropdown').classList.remove('open');
          document.getElementById('itemQty').value=qty&&qty>0?qty:(lastQtyMap[selItem]||'');
          if(qty&&qty>0)addItem();else document.getElementById('itemQty').focus();
        } else {
          document.getElementById('itemSearch').value=itemText||finalText;
          onItemSearch();
          if(qty)document.getElementById('itemQty').value=qty;
          toast('اختار الصنف الصح من القايمة اللي ظهرت','info');
        }
      }
    }
  });
}



