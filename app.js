// ========================================
// BUTUANSTAY - FULL APPLICATION JAVASCRIPT
// ========================================

// 1. SAMPLE BUTUAN CITY RENTAL PROPERTY DATA
const propertiesData = [
  { id:1, name:"Ampayon Student Suites", barangay:"Brgy. Ampayon", landmark:"CSU Ampayon", distance:"250m walk to CSU Main Gate", type:"Bedspace", price:2200, status:"2 Beds Left", available:true, floodRisk:"Low Risk", lat:8.9566, lng:125.5968, kwhRate:"₱12.50 / kWh (Sub-metered)", waterRate:"₱150 fixed / head", safetyNotes:"Sample listing located on elevated terrain. Verify actual site elevation, drainage, and flood history before renting.", amenities:["Sub-meter kWh","100Mbps Fiber Wi-Fi","Flood-Elevated","Study Lounge","CCTV Security"], image:"https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80" },
  { id:2, name:"Montilla Corner Residences", barangay:"Brgy. Dagohoy (Downtown)", landmark:"FSUU / Montilla Blvd", distance:"180m to FSUU Morelos Campus", type:"Solo Room", price:4500, status:"Available", available:true, floodRisk:"Low Risk", lat:8.9482, lng:125.5419, kwhRate:"₱12.50 / kWh (Individual Meter)", waterRate:"₱32.00 / m³ (BCWD Sub-meter)", safetyNotes:"Sample listing with concrete second- and third-floor rooms. Confirm building permits, drainage, and flood exposure with the property owner.", amenities:["Individual kWh Meter","Private CR","Fiber Wi-Fi","Backup Solar Lights","Near Multicab Route"], image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" },
  { id:3, name:"Libertad SafeHaven Studio Flats", barangay:"Brgy. Libertad", landmark:"Robinsons Place Butuan", distance:"400m to Robinsons Place", type:"Studio Apartment", price:7500, status:"Available", available:true, floodRisk:"Low Risk", lat:8.9438, lng:125.5186, kwhRate:"₱12.20 / kWh (ANECO Direct)", waterRate:"₱32.00 / m³ (BCWD Direct)", safetyNotes:"Sample listing. Confirm exact location, ground elevation, and official flood hazard classification before making a rental decision.", amenities:["Aircon Ready","Own Sink & CR","Flood-Safe Zone","Gated Parking","Fiber Ready"], image:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80" },
  { id:4, name:"Baan Riverside Boarding House", barangay:"Brgy. Baan Riverside", landmark:"SM City Butuan", distance:"650m to SM City Butuan", type:"Bedspace", price:1800, status:"3 Beds Left", available:true, floodRisk:"Moderate Risk", lat:8.9511, lng:125.5489, kwhRate:"₱13.00 / kWh (Shared Meter)", waterRate:"₱120 fixed / head", safetyNotes:"Sample listing marked moderate risk for demonstration. Verify flood history and evacuation access. Elevated rooms do not eliminate surrounding-area flood risk.", amenities:["2nd Floor Elevated Rooms","Sub-meter kWh","Laundry Area","Near SM Butuan"], image:"https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80" },
  { id:5, name:"SJIT Scholar's Dormitory", barangay:"Brgy. Tandang Sora", landmark:"SJIT", distance:"120m to SJIT Main", type:"Solo Room", price:3800, status:"Occupied", available:false, floodRisk:"Low Risk", lat:8.9431, lng:125.5425, kwhRate:"₱12.50 / kWh (Sub-metered)", waterRate:"₱180 fixed / mo", safetyNotes:"Sample listing with elevated foundation. Currently marked occupied in this demonstration dataset.", amenities:["Biometric Gate","Sub-meter kWh","Free Drinking Water","Study Hall"], image:"https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80" },
  { id:6, name:"Aquino Ave Executive Studios", barangay:"Brgy. Imadejas", landmark:"SM City Butuan", distance:"300m to SM City Butuan", type:"Studio Apartment", price:8500, status:"1 Unit Left", available:true, floodRisk:"Low Risk", lat:8.9489, lng:125.5342, kwhRate:"₱12.50 / kWh (Sub-metered)", waterRate:"₱32.00 / m³ (Sub-metered)", safetyNotes:"Sample listing along J.C. Aquino Avenue. Verify exact address, building facilities, and utility billing terms with the landlord.", amenities:["Brownout Backup Wi-Fi","Sub-meter kWh & Water","Private Bath","CCTV","24/7 Guard"], image:"https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80" }
];

// 2. SAMPLE LANDLORD / TENANT DATA
const landlordTenants = [
  { room:"Room 101", tenant:"Jessa Mae Polinar", origin:"Bayugan City, Agusan del Sur", affiliation:"CSU Ampayon (BS Forestry)", emergency:"0917-442-8910 (Mother)", rent:2200, prevKwh:1420, currKwh:1468, prevWater:84, currWater:88, status:"Pending Bill" },
  { room:"Room 102", tenant:"Mark Anthony Cuartero", origin:"Cabadbaran City, Agusan del Norte", affiliation:"CSU Ampayon (BS Civil Eng.)", emergency:"0928-901-3341 (Father)", rent:2200, prevKwh:2110, currKwh:2175, prevWater:112, currWater:117, status:"Pending Bill" },
  { room:"Room 201", tenant:"Clarisse Joy Magno", origin:"San Francisco, Agusan del Sur", affiliation:"Concentrix Butuan (BPO)", emergency:"0915-773-2094 (Sister)", rent:4500, prevKwh:3050, currKwh:3142, prevWater:64, currWater:69, status:"Pending Bill" },
  { room:"Room 202", tenant:"Ryan Dave Tupaz", origin:"Surigao City, Surigao del Norte", affiliation:"DPWH Region XIII", emergency:"0939-612-8840 (Spouse)", rent:4500, prevKwh:1890, currKwh:1940, prevWater:51, currWater:55, status:"Paid" }
];

let activeSelectedProperty = null;
let modalMapInstance = null;
let mainMapInstance = null;
let propertyMarkersLayer = null;
let floodZonesLayer = null;

const BUTUAN_CENTER = [8.9475, 125.5406];
const BUTUAN_ZOOM = 13;

function byId(id) { return document.getElementById(id); }
function money(value) { return Number(value || 0).toLocaleString('en-PH', { maximumFractionDigits:2 }); }

// 3. STARTUP
window.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  initMainLeafletMap();
  applyFilters();
  initLandlordDashboard();

  const dateInput = byId('res-date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
    dateInput.min = new Date().toISOString().split('T')[0];
  }
});

// 4. MAIN LEAFLET MAP
function initMainLeafletMap() {
  const mapElement = byId('main-leaflet-map');
  if (!mapElement) return;
  if (typeof L === 'undefined') {
    mapElement.innerHTML = '<div class="p-6 text-center text-red-700">Leaflet did not load. Check your internet connection and CDN access.</div>';
    console.error('Leaflet library is unavailable.');
    return;
  }
  if (mainMapInstance) {
    mainMapInstance.invalidateSize();
    return;
  }

  mainMapInstance = L.map(mapElement, {
    center: BUTUAN_CENTER,
    zoom: BUTUAN_ZOOM,
    minZoom: 11,
    maxZoom: 19,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(mainMapInstance);

  floodZonesLayer = L.layerGroup().addTo(mainMapInstance);
  propertyMarkersLayer = L.layerGroup().addTo(mainMapInstance);
  renderFloodZones();

  L.control.scale({ imperial:false, metric:true, position:'bottomleft' }).addTo(mainMapInstance);

  setTimeout(() => mainMapInstance && mainMapInstance.invalidateSize(), 250);
  window.addEventListener('resize', () => mainMapInstance && mainMapInstance.invalidateSize());
  console.log('Butuan City Leaflet map initialized.');
}

// Illustrative buffers only; not official flood hazard polygons.
function renderFloodZones() {
  if (!floodZonesLayer) return;
  floodZonesLayer.clearLayers();

  propertiesData.filter(p => p.floodRisk === 'Low Risk').forEach(prop => {
    L.circle([prop.lat, prop.lng], {
      radius: 130, color:'#059669', weight:1.5, opacity:.65,
      fillColor:'#10B981', fillOpacity:.08, interactive:false
    }).addTo(floodZonesLayer);
  });

  const moderate = propertiesData.filter(p => p.floodRisk === 'Moderate Risk');
  moderate.forEach(prop => {
    L.circle([prop.lat, prop.lng], {
      radius:220, color:'#D97706', weight:1.5, opacity:.8,
      fillColor:'#F59E0B', fillOpacity:.13, interactive:false
    }).addTo(floodZonesLayer);
  });
}

function renderMapPins(list) {
  if (!mainMapInstance || !propertyMarkersLayer) return;
  propertyMarkersLayer.clearLayers();

  list.forEach(prop => {
    const markerClass = !prop.available ? 'occupied' : (prop.floodRisk === 'Low Risk' ? 'low-risk' : 'moderate-risk');
    const icon = L.divIcon({
      className:'property-price-marker',
      html:`<div class="price-marker-content ${markerClass}"><div class="price-marker-label">₱${money(prop.price)}</div><div class="price-marker-dot"></div></div>`,
      iconSize:[1, 1],
      iconAnchor:[0, 0]
    });

    const marker = L.marker([prop.lat, prop.lng], { icon, title:prop.name, riseOnHover:true });
    marker.bindPopup(`
      <div style="min-width:190px">
        <strong style="font-size:13px;color:#0f172a">${prop.name}</strong>
        <div style="color:#64748b;font-size:11px">${prop.barangay}</div>
        <div style="font-size:15px;font-weight:800;color:#0f766e;margin-top:5px">₱${money(prop.price)} / month</div>
        <div style="font-size:11px;margin-top:3px">${prop.floodRisk} · ${prop.status}</div>
        <button type="button" onclick="openRoomModal(${prop.id})" style="background:#0f766e;color:white;padding:7px 10px;border-radius:7px;width:100%;margin-top:9px;font-size:11px;font-weight:700">View Property Details</button>
      `);
      marker.on('click', () => { activeSelectedProperty = prop; });
      marker.addTo(propertyMarkersLayer);
  });
}

function resetMapView() {
  if (mainMapInstance) mainMapInstance.flyTo(BUTUAN_CENTER, BUTUAN_ZOOM, { animate:true, duration:1 });
  resetFilters();
}

// 5. ROLE SWITCHER
function switchRole(role) {
  const renter = byId('view-renter');
  const landlord = byId('view-landlord');
  const renterBtn = byId('btn-role-renter');
  const landlordBtn = byId('btn-role-landlord');
  if (role === 'renter') {
    renter.classList.remove('hidden');
    landlord.classList.add('hidden');
    renterBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-white text-teal-800 shadow-sm';
    landlordBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold text-slate-600';
    requestAnimationFrame(() => mainMapInstance && mainMapInstance.invalidateSize());
  } else {
    renter.classList.add('hidden');
    landlord.classList.remove('hidden');
    landlordBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-white text-teal-800 shadow-sm';
    renterBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold text-slate-600';
  }
  if (window.lucide) lucide.createIcons();
}

// 6. FILTERS AND RENTAL CARDS
function applyFilters() {
  const landmark = byId('filter-landmark').value;
  const roomType = byId('filter-type').value;
  const maxBudget = parseInt(byId('filter-budget').value, 10) || Infinity;
  const floodSafeOnly = byId('filter-flood-safe').checked;
  const availableOnly = byId('filter-available').checked;

  const filtered = propertiesData.filter(prop => {
    if (landmark !== 'all' && prop.landmark !== landmark) return false;
    if (roomType !== 'all' && prop.type !== roomType) return false;
    if (prop.price > maxBudget) return false;
    if (floodSafeOnly && prop.floodRisk !== 'Low Risk') return false;
    if (availableOnly && !prop.available) return false;
    return true;
  });

  byId('results-count').textContent = filtered.length;
  renderRentalCards(filtered);
  renderMapPins(filtered);
}

function resetFilters() {
  byId('filter-landmark').value = 'all';
  byId('filter-type').value = 'all';
  byId('filter-budget').value = '15000';
  byId('filter-flood-safe').checked = false;
  byId('filter-available').checked = false;
  applyFilters();
  showToast('Filters reset — showing all Butuan properties.');
}

function renderRentalCards(list) {
  const container = byId('rental-cards-container');
  if (!list.length) {
    container.innerHTML = `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center lg:col-span-2"><h3 class="font-bold">No matching rooms found</h3><p class="text-xs text-slate-500 mt-1">Try increasing your budget or changing the filters.</p><button onclick="resetFilters()" class="primary-button mt-4">Show all rentals</button></div>`;
    return;
  }

  container.innerHTML = list.map(prop => {
    const low = prop.floodRisk === 'Low Risk';
    const floodClass = low ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200';
    const availabilityClass = prop.available ? 'bg-teal-50 text-teal-800 border-teal-200' : 'bg-slate-100 text-slate-500 border-slate-200';
    return `
      <article class="rental-card sm:flex sm:flex-row">
        <div class="sm:w-40 sm:shrink-0 relative"><img src="${prop.image}" alt="${prop.name}" onerror="this.src='https://placehold.co/400x300/0F766E/FFFFFF?text=ButuanStay'"><span class="absolute top-2 left-2 rounded-lg bg-slate-900/85 text-white text-[10px] font-bold px-2 py-1">${prop.type}</span></div>
        <div class="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex justify-between gap-2 flex-wrap mb-2"><span class="text-[10px] font-bold px-2 py-1 rounded-full border ${floodClass}">${prop.floodRisk}</span><span class="text-[10px] font-bold px-2 py-1 rounded-full border ${availabilityClass}">${prop.status}</span></div>
            <h3 class="font-extrabold text-slate-900">${prop.name}</h3>
            <p class="text-xs text-slate-500 mt-1">${prop.barangay} · ${prop.distance}</p>
            <div class="flex flex-wrap gap-1 mt-3">${prop.amenities.slice(0,3).map(a => `<span class="text-[10px] bg-slate-100 text-slate-600 rounded-md px-2 py-1">${a}</span>`).join('')}</div>
          </div>
          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2"><div><strong class="text-lg">₱${money(prop.price)}</strong><span class="text-xs text-slate-500"> / month</span></div><button onclick="openRoomModal(${prop.id})" class="primary-button">View Room & Reserve →</button></div>
        </div>
      </article>`;
  }).join('');
}

// 7. ROOM DETAILS AND MODAL LEAFLET MAP
function renderModalLeafletMap(prop) {
  byId('modal-coords-label').textContent = `${prop.lat.toFixed(4)}° N, ${prop.lng.toFixed(4)}° E`;

  if (modalMapInstance) {
    modalMapInstance.remove();
    modalMapInstance = null;
  }

  modalMapInstance = L.map('modal-leaflet-map', {
    center:[prop.lat, prop.lng], zoom:16, scrollWheelZoom:false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(modalMapInstance);

  const color = prop.floodRisk === 'Low Risk' ? '#059669' : '#D97706';
  L.circle([prop.lat, prop.lng], {
    color, fillColor:color, fillOpacity:.18, radius:120
  }).addTo(modalMapInstance);

  L.marker([prop.lat, prop.lng]).addTo(modalMapInstance)
    .bindPopup(`<strong>${prop.name}</strong><br>${prop.distance}<br><em>${prop.floodRisk}</em>`)
    .openPopup();

  setTimeout(() => modalMapInstance && modalMapInstance.invalidateSize(), 250);
}

function openRoomModal(propId) {
  const prop = propertiesData.find(p => p.id === propId);
  if (!prop) return;
  activeSelectedProperty = prop;

  byId('modal-room-img').src = prop.image;
  byId('modal-room-title').textContent = prop.name;
  byId('modal-room-subtitle').textContent = `${prop.barangay} • ${prop.distance}`;
  byId('modal-room-price').textContent = `₱${money(prop.price)} / mo`;
  byId('modal-room-kwh').textContent = prop.kwhRate;
  byId('modal-room-water').textContent = prop.waterRate;
  byId('modal-safety-notes').textContent = prop.safetyNotes;

  const flood = byId('modal-flood-badge');
  flood.textContent = `${prop.floodRisk} Zone`;
  flood.className = `badge ${prop.floodRisk === 'Low Risk' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`;

  const availability = byId('modal-avail-badge');
  availability.textContent = prop.status;
  availability.className = `badge ${prop.available ? 'bg-teal-100 text-teal-800' : 'bg-slate-200 text-slate-600'}`;

  byId('modal-amenities').innerHTML = prop.amenities.map(a => `<span class="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200">${a}</span>`).join('');
  byId('modal-submit-btn').textContent = !prop.available ? 'Join Waitlist' : 'Confirm Request';

  byId('room-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  renderModalLeafletMap(prop);
}

function closeRoomModal() {
  byId('room-modal').classList.add('hidden');
  document.body.style.overflow = '';
  if (modalMapInstance) {
    modalMapInstance.remove();
    modalMapInstance = null;
  }
}

function submitReservation(event) {
  event.preventDefault();
  if (!activeSelectedProperty) return;

  const name = byId('res-name').value.trim();
  const actionType = byId('res-action-type').value;
  const date = byId('res-date').value;

  if (!name || !date) {
    showToast('Please complete your name and preferred date.');
    return;
  }

  if (actionType === 'reserve' && activeSelectedProperty.available) {
    activeSelectedProperty.status = 'Reserved (Pending KYC)';
    activeSelectedProperty.available = false;
    applyFilters();
  }

  const propertyName = activeSelectedProperty.name;
  closeRoomModal();
  showToast(`${actionType === 'reserve' ? 'Reservation request' : 'Viewing request'} submitted for ${name}: ${propertyName} (${date}). Demo only; no SMS was sent.`);
  byId('reservation-form').reset();
}

// 8. LANDLORD DASHBOARD AND BILLING
function initLandlordDashboard() {
  const select = byId('calc-tenant-select');
  select.innerHTML = landlordTenants.map((t, index) => `<option value="${index}">${t.room} — ${t.tenant} (Base: ₱${money(t.rent)})</option>`).join('');
  renderLandlordLedger();
  loadTenantMeterData();
}

function renderLandlordLedger() {
  const tbody = byId('landlord-ledger-body');
  const pending = landlordTenants.filter(t => t.status !== 'Paid').length;
  byId('kpi-pending-count').textContent = `${pending} Rooms`;

  tbody.innerHTML = landlordTenants.map((t, index) => {
    const badge = t.status === 'Paid'
      ? '<span class="text-[10px] font-bold rounded-full px-2 py-1 bg-emerald-50 text-emerald-700">Paid</span>'
      : '<span class="text-[10px] font-bold rounded-full px-2 py-1 bg-amber-50 text-amber-700">Pending Bill</span>';
    return `<tr class="border-t border-slate-100 hover:bg-slate-50"><td class="p-3"><strong>${t.room}</strong><div class="text-xs text-slate-500">${t.tenant}</div></td><td class="p-3 text-xs">${t.affiliation}<div class="text-slate-400">${t.origin}</div></td><td class="p-3 font-bold">₱${money(t.rent)}</td><td class="p-3">${badge}</td><td class="p-3 text-right"><button onclick="selectTenantForBilling(${index})" class="text-xs font-bold text-teal-700">Bill Meter</button></td></tr>`;
  }).join('');
}

function selectTenantForBilling(index) {
  byId('calc-tenant-select').value = index;
  loadTenantMeterData();
  showToast(`Loaded ${landlordTenants[index].room} sub-meter readings.`);
}

function loadTenantMeterData() {
  const idx = parseInt(byId('calc-tenant-select').value, 10);
  const tenant = landlordTenants[idx];
  if (!tenant) return;
  byId('calc-prev-kwh').value = tenant.prevKwh;
  byId('calc-curr-kwh').value = tenant.currKwh;
  byId('calc-prev-water').value = tenant.prevWater;
  byId('calc-curr-water').value = tenant.currWater;
  calculateSubMeterBill();
}

function calculateSubMeterBill() {
  const idx = parseInt(byId('calc-tenant-select').value, 10);
  const tenant = landlordTenants[idx];
  if (!tenant) return;

  const kwhRate = parseFloat(byId('calc-kwh-rate').value) || 0;
  const prevKwh = parseFloat(byId('calc-prev-kwh').value) || 0;
  const currKwh = parseFloat(byId('calc-curr-kwh').value) || 0;
  const usedKwh = Math.max(0, currKwh - prevKwh);
  const elecCost = usedKwh * kwhRate;

  const waterRate = parseFloat(byId('calc-water-rate').value) || 0;
  const prevWater = parseFloat(byId('calc-prev-water').value) || 0;
  const currWater = parseFloat(byId('calc-curr-water').value) || 0;
  const usedWater = Math.max(0, currWater - prevWater);
  const waterCost = usedWater * waterRate;

  const utilities = elecCost + waterCost;
  const total = tenant.rent + utilities;

  byId('calc-used-kwh').textContent = `${usedKwh.toFixed(1)} kWh`;
  byId('calc-elec-cost').textContent = `₱${elecCost.toFixed(2)}`;
  byId('calc-used-water').textContent = `${usedWater.toFixed(1)} m³`;
  byId('calc-water-cost').textContent = `₱${waterCost.toFixed(2)}`;
  byId('calc-base-rent').textContent = `₱${tenant.rent.toLocaleString('en-PH',{minimumFractionDigits:2})}`;
  byId('calc-total-utils').textContent = `₱${utilities.toLocaleString('en-PH',{minimumFractionDigits:2})}`;
  byId('calc-grand-total').textContent = `₱${total.toLocaleString('en-PH',{minimumFractionDigits:2})}`;
}

function generateAndSendInvoice() {
  const idx = parseInt(byId('calc-tenant-select').value, 10);
  const tenant = landlordTenants[idx];
  if (!tenant) return;
  const grandTotal = byId('calc-grand-total').textContent;
  const usedKwh = byId('calc-used-kwh').textContent;
  const usedWater = byId('calc-used-water').textContent;

  tenant.status = 'Paid';
  renderLandlordLedger();

  byId('inv-preview-title').textContent = `Invoice preview for ${tenant.tenant} (${tenant.room})`;
  byId('inv-preview-body').textContent = `Demo invoice: Base rent ₱${money(tenant.rent)} + Electric (${usedKwh}) + Water (${usedWater}) = Total ${grandTotal}. No actual SMS or PDF was sent.`;
  byId('invoice-preview-box').classList.remove('hidden');
  showToast(`Demo invoice prepared: ${grandTotal}.`);
}

// 9. COMPLIANCE LOGBOOK AND CSV
function openBarangayModal() {
  byId('barangay-table-body').innerHTML = landlordTenants.map(t => `
    <tr class="border-t border-slate-100">
      <td class="p-3 font-bold">${t.room}</td><td class="p-3">${t.tenant}</td>
      <td class="p-3">${t.origin}</td><td class="p-3">${t.affiliation}</td>
      <td class="p-3">${t.emergency}</td><td class="p-3"><span class="text-emerald-700 font-bold">Sample record</span></td>
    </tr>`).join('');
  byId('barangay-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeBarangayModal() {
  byId('barangay-modal').classList.add('hidden');
  document.body.style.overflow = '';
}
function buildComplianceCSV() {
  const headers = ['Room','Tenant Name','Home Municipality','School/Employer','Emergency Contact','ID Status'];
  const rows = landlordTenants.map(t => [t.room,t.tenant,t.origin,t.affiliation,t.emergency,'Sample record']);
  return [headers,...rows].map(row => row.map(value => `"${String(value).replace(/"/g,'""')}"`).join(',')).join('\r\n');
}
async function copyComplianceCSV() {
  const csv = buildComplianceCSV();
  try {
    await navigator.clipboard.writeText(csv);
    showToast('Tenant logbook CSV copied to clipboard.');
  } catch (error) {
    const area = document.createElement('textarea');
    area.value = csv;
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
    showToast('Tenant logbook CSV copied.');
  }
}
function downloadComplianceReport() {
  const blob = new Blob([buildComplianceCSV()], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Butuan_Tenant_Registry.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('Tenant registry CSV downloaded.');
}

// 10. TOAST NOTIFICATION
function showToast(message) {
  const container = byId('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Close modals by clicking outside or pressing Escape.
document.addEventListener('click', event => {
  if (event.target === byId('room-modal')) closeRoomModal();
  if (event.target === byId('barangay-modal')) closeBarangayModal();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!byId('room-modal').classList.contains('hidden')) closeRoomModal();
    if (!byId('barangay-modal').classList.contains('hidden')) closeBarangayModal();
  }
});
