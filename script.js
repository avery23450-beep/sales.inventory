// Permanent dataset from supply_chain_data.csv (100 SKUs)
const SUPPLY_CHAIN_DATA = [
  {"Product type":"haircare","SKU":"SKU0","Price":69.808,"Availability":55,"Number of products sold":802,"Revenue generated":8661.9968,"Customer demographics":"Non-binary","Stock levels":58,"Lead times":7,"Order quantities":96},
  {"Product type":"skincare","SKU":"SKU1","Price":14.8435,"Availability":95,"Number of products sold":736,"Revenue generated":7460.9001,"Customer demographics":"Female","Stock levels":53,"Lead times":30,"Order quantities":37},
  {"Product type":"haircare","SKU":"SKU2","Price":11.3197,"Availability":34,"Number of products sold":8,"Revenue generated":9577.7496,"Customer demographics":"Unknown","Stock levels":1,"Lead times":10,"Order quantities":88},
  {"Product type":"skincare","SKU":"SKU3","Price":61.1633,"Availability":68,"Number of products sold":83,"Revenue generated":7766.8364,"Customer demographics":"Non-binary","Stock levels":23,"Lead times":13,"Order quantities":59},
  {"Product type":"skincare","SKU":"SKU4","Price":4.8055,"Availability":26,"Number of products sold":871,"Revenue generated":2686.5052,"Customer demographics":"Non-binary","Stock levels":5,"Lead times":3,"Order quantities":56},
  {"Product type":"haircare","SKU":"SKU5","Price":1.699976,"Availability":87,"Number of products sold":147,"Revenue generated":2828.3487,"Customer demographics":"Non-binary","Stock levels":90,"Lead times":23,"Order quantities":66},
  {"Product type":"skincare","SKU":"SKU6","Price":4.0783,"Availability":44,"Number of products sold":65,"Revenue generated":7823.4766,"Customer demographics":"Male","Stock levels":11,"Lead times":15,"Order quantities":58},
  {"Product type":"cosmetics","SKU":"SKU7","Price":42.9584,"Availability":78,"Number of products sold":426,"Revenue generated":8496.1038,"Customer demographics":"Female","Stock levels":35,"Lead times":18,"Order quantities":11},
  {"Product type":"cosmetics","SKU":"SKU8","Price":63.166,"Availability":70,"Number of products sold":150,"Revenue generated":9364.6735,"Customer demographics":"Unknown","Stock levels":5,"Lead times":10,"Order quantities":15},
  {"Product type":"skincare","SKU":"SKU9","Price":64.4628,"Availability":56,"Number of products sold":980,"Revenue generated":4971.146,"Customer demographics":"Unknown","Stock levels":14,"Lead times":27,"Order quantities":83},
  {"Product type":"skincare","SKU":"SKU10","Price":15.7078,"Availability":11,"Number of products sold":996,"Revenue generated":2330.9658,"Customer demographics":"Female","Stock levels":51,"Lead times":13,"Order quantities":80},
  {"Product type":"skincare","SKU":"SKU11","Price":90.6355,"Availability":19,"Number of products sold":160,"Revenue generated":4608.6809,"Customer demographics":"Non-binary","Stock levels":46,"Lead times":23,"Order quantities":60},
  {"Product type":"haircare","SKU":"SKU12","Price":71.2133,"Availability":75,"Number of products sold":287,"Revenue generated":7644.6098,"Customer demographics":"Unknown","Stock levels":49,"Lead times":21,"Order quantities":26},
  {"Product type":"skincare","SKU":"SKU13","Price":16.1604,"Availability":7,"Number of products sold":110,"Revenue generated":9296.3929,"Customer demographics":"Unknown","Stock levels":87,"Lead times":14,"Order quantities":26},
  {"Product type":"skincare","SKU":"SKU14","Price":99.1713,"Availability":26,"Number of products sold":562,"Revenue generated":8630.0809,"Customer demographics":"Non-binary","Stock levels":73,"Lead times":28,"Order quantities":7},
  {"Product type":"skincare","SKU":"SKU15","Price":36.9899,"Availability":24,"Number of products sold":516,"Revenue generated":3039.0222,"Customer demographics":"Unknown","Stock levels":9,"Lead times":8,"Order quantities":69},
  {"Product type":"skincare","SKU":"SKU16","Price":7.5472,"Availability":87,"Number of products sold":9,"Revenue generated":3348.6552,"Customer demographics":"Female","Stock levels":2,"Lead times":5,"Order quantities":78},
  {"Product type":"cosmetics","SKU":"SKU17","Price":81.4625,"Availability":65,"Number of products sold":582,"Revenue generated":5676.9499,"Customer demographics":"Male","Stock levels":22,"Lead times":27,"Order quantities":2},
  {"Product type":"haircare","SKU":"SKU18","Price":36.4452,"Availability":23,"Number of products sold":31,"Revenue generated":3237.8225,"Customer demographics":"Unknown","Stock levels":10,"Lead times":10,"Order quantities":46},
  {"Product type":"skincare","SKU":"SKU19","Price":51.9698,"Availability":26,"Number of products sold":55,"Revenue generated":4111.7165,"Customer demographics":"Female","Stock levels":78,"Lead times":20,"Order quantities":96},
  {"Product type":"skincare","SKU":"SKU20","Price":96.3411,"Availability":34,"Number of products sold":240,"Revenue generated":6940.788,"Customer demographics":"Female","Stock levels":48,"Lead times":21,"Order quantities":82},
  {"Product type":"cosmetics","SKU":"SKU21","Price":84.8939,"Availability":62,"Number of products sold":828,"Revenue generated":4859.2355,"Customer demographics":"Non-binary","Stock levels":60,"Lead times":26,"Order quantities":27},
  {"Product type":"haircare","SKU":"SKU22","Price":24.6923,"Availability":46,"Number of products sold":78,"Revenue generated":6325.1847,"Customer demographics":"Unknown","Stock levels":36,"Lead times":24,"Order quantities":16},
  {"Product type":"haircare","SKU":"SKU23","Price":43.2856,"Availability":56,"Number of products sold":764,"Revenue generated":5135.7523,"Customer demographics":"Female","Stock levels":96,"Lead times":11,"Order quantities":14},
  {"Product type":"haircare","SKU":"SKU24","Price":3.5262,"Availability":87,"Number of products sold":617,"Revenue generated":3316.4035,"Customer demographics":"Unknown","Stock levels":4,"Lead times":26,"Order quantities":2},
  {"Product type":"haircare","SKU":"SKU25","Price":63.8283,"Availability":42,"Number of products sold":794,"Revenue generated":2263.1293,"Customer demographics":"Unknown","Stock levels":57,"Lead times":18,"Order quantities":66},
  {"Product type":"haircare","SKU":"SKU26","Price":97.4465,"Availability":14,"Number of products sold":308,"Revenue generated":7899.392,"Customer demographics":"Non-binary","Stock levels":85,"Lead times":24,"Order quantities":27},
  {"Product type":"cosmetics","SKU":"SKU27","Price":92.9968,"Availability":16,"Number of products sold":76,"Revenue generated":2683.508,"Customer demographics":"Female","Stock levels":58,"Lead times":29,"Order quantities":56},
  {"Product type":"cosmetics","SKU":"SKU28","Price":2.3973,"Availability":8,"Number of products sold":794,"Revenue generated":3617.5063,"Customer demographics":"Unknown","Stock levels":56,"Lead times":14,"Order quantities":59},
  {"Product type":"cosmetics","SKU":"SKU29","Price":63.4476,"Availability":54,"Number of products sold":209,"Revenue generated":9632.7771,"Customer demographics":"Male","Stock levels":45,"Lead times":10,"Order quantities":49},
  {"Product type":"haircare","SKU":"SKU30","Price":8.0228,"Availability":77,"Number of products sold":685,"Revenue generated":4320.9969,"Customer demographics":"Unknown","Stock levels":95,"Lead times":11,"Order quantities":79},
  {"Product type":"skincare","SKU":"SKU31","Price":50.8474,"Availability":79,"Number of products sold":60,"Revenue generated":5048.504,"Customer demographics":"Male","Stock levels":6,"Lead times":17,"Order quantities":44},
  {"Product type":"skincare","SKU":"SKU32","Price":79.7573,"Availability":37,"Number of products sold":151,"Revenue generated":6922.897,"Customer demographics":"Male","Stock levels":20,"Lead times":14,"Order quantities":12},
  {"Product type":"cosmetics","SKU":"SKU33","Price":63.829,"Availability":22,"Number of products sold":249,"Revenue generated":8001.6132,"Customer demographics":"Female","Stock levels":4,"Lead times":17,"Order quantities":95},
  {"Product type":"skincare","SKU":"SKU34","Price":36.4737,"Availability":79,"Number of products sold":650,"Revenue generated":6751.8781,"Customer demographics":"Female","Stock levels":1,"Lead times":26,"Order quantities":21},
  {"Product type":"cosmetics","SKU":"SKU35","Price":84.9584,"Availability":20,"Number of products sold":62,"Revenue generated":8429.0138,"Customer demographics":"Female","Stock levels":39,"Lead times":10,"Order quantities":27},
  {"Product type":"skincare","SKU":"SKU36","Price":9.4313,"Availability":77,"Number of products sold":963,"Revenue generated":7573.4025,"Customer demographics":"Male","Stock levels":18,"Lead times":12,"Order quantities":66},
  {"Product type":"skincare","SKU":"SKU37","Price":23.3999,"Availability":14,"Number of products sold":963,"Revenue generated":2438.3399,"Customer demographics":"Male","Stock levels":25,"Lead times":8,"Order quantities":35},
  {"Product type":"cosmetics","SKU":"SKU38","Price":52.0759,"Availability":33,"Number of products sold":705,"Revenue generated":9655.133,"Customer demographics":"Non-binary","Stock levels":73,"Lead times":19,"Order quantities":82},
  {"Product type":"cosmetics","SKU":"SKU39","Price":19.1275,"Availability":11,"Number of products sold":176,"Revenue generated":1839.6094,"Customer demographics":"Female","Stock levels":50,"Lead times":13,"Order quantities":75},
  {"Product type":"skincare","SKU":"SKU40","Price":80.5227,"Availability":31,"Number of products sold":33,"Revenue generated":6099.9441,"Customer demographics":"Non-binary","Stock levels":93,"Lead times":23,"Order quantities":6},
  {"Product type":"skincare","SKU":"SKU41","Price":99.1133,"Availability":56,"Number of products sold":271,"Revenue generated":4329.175,"Customer demographics":"Female","Stock levels":37,"Lead times":14,"Order quantities":70},
  {"Product type":"skincare","SKU":"SKU42","Price":46.5204,"Availability":35,"Number of products sold":777,"Revenue generated":4111.3641,"Customer demographics":"Female","Stock levels":55,"Lead times":6,"Order quantities":48},
  {"Product type":"haircare","SKU":"SKU43","Price":11.7973,"Availability":27,"Number of products sold":238,"Revenue generated":6579.9693,"Customer demographics":"Male","Stock levels":28,"Lead times":27,"Order quantities":23},
  {"Product type":"cosmetics","SKU":"SKU44","Price":87.2194,"Availability":31,"Number of products sold":483,"Revenue generated":2924.7166,"Customer demographics":"Unknown","Stock levels":13,"Lead times":19,"Order quantities":72},
  {"Product type":"haircare","SKU":"SKU45","Price":33.7842,"Availability":1,"Number of products sold":24,"Revenue generated":5261.456,"Customer demographics":"Female","Stock levels":88,"Lead times":30,"Order quantities":52},
  {"Product type":"haircare","SKU":"SKU46","Price":90.2683,"Availability":17,"Number of products sold":815,"Revenue generated":2438.3399,"Customer demographics":"Unknown","Stock levels":95,"Lead times":27,"Order quantities":53},
  {"Product type":"skincare","SKU":"SKU47","Price":75.2912,"Availability":42,"Number of products sold":205,"Revenue generated":2873.7414,"Customer demographics":"Male","Stock levels":4,"Lead times":15,"Order quantities":51},
  {"Product type":"haircare","SKU":"SKU48","Price":76.0355,"Availability":28,"Number of products sold":29,"Revenue generated":4935.7575,"Customer demographics":"Female","Stock levels":73,"Lead times":12,"Order quantities":69},
  {"Product type":"cosmetics","SKU":"SKU49","Price":26.1553,"Availability":31,"Number of products sold":417,"Revenue generated":7698.436,"Customer demographics":"Unknown","Stock levels":81,"Lead times":2,"Order quantities":44},
  {"Product type":"cosmetics","SKU":"SKU50","Price":13.9722,"Availability":91,"Number of products sold":315,"Revenue generated":4657.9918,"Customer demographics":"Unknown","Stock levels":64,"Lead times":7,"Order quantities":59},
  {"Product type":"haircare","SKU":"SKU51","Price":23.1803,"Availability":96,"Number of products sold":154,"Revenue generated":7294.7521,"Customer demographics":"Male","Stock levels":49,"Lead times":16,"Order quantities":26},
  {"Product type":"skincare","SKU":"SKU52","Price":23.1315,"Availability":100,"Number of products sold":946,"Revenue generated":7694.1424,"Customer demographics":"Non-binary","Stock levels":78,"Lead times":10,"Order quantities":6},
  {"Product type":"skincare","SKU":"SKU53","Price":30.3412,"Availability":93,"Number of products sold":242,"Revenue generated":8684.6224,"Customer demographics":"Male","Stock levels":86,"Lead times":23,"Order quantities":52},
  {"Product type":"haircare","SKU":"SKU54","Price":31.1462,"Availability":82,"Number of products sold":204,"Revenue generated":6960.9469,"Customer demographics":"Unknown","Stock levels":39,"Lead times":5,"Order quantities":12},
  {"Product type":"haircare","SKU":"SKU55","Price":68.1904,"Availability":77,"Number of products sold":120,"Revenue generated":3642.5519,"Customer demographics":"Unknown","Stock levels":28,"Lead times":20,"Order quantities":52},
  {"Product type":"haircare","SKU":"SKU56","Price":22.9422,"Availability":14,"Number of products sold":779,"Revenue generated":8411.797,"Customer demographics":"Male","Stock levels":90,"Lead times":18,"Order quantities":66},
  {"Product type":"haircare","SKU":"SKU57","Price":49.2673,"Availability":24,"Number of products sold":685,"Revenue generated":6109.1463,"Customer demographics":"Non-binary","Stock levels":5,"Lead times":18,"Order quantities":51},
  {"Product type":"skincare","SKU":"SKU58","Price":59.8415,"Availability":88,"Number of products sold":781,"Revenue generated":2390.8079,"Customer demographics":"Female","Stock levels":10,"Lead times":5,"Order quantities":44},
  {"Product type":"cosmetics","SKU":"SKU59","Price":76.962,"Availability":56,"Number of products sold":485,"Revenue generated":5938.2102,"Customer demographics":"Non-binary","Stock levels":35,"Lead times":26,"Order quantities":75},
  {"Product type":"skincare","SKU":"SKU60","Price":46.968,"Availability":26,"Number of products sold":659,"Revenue generated":2003.4017,"Customer demographics":"Male","Stock levels":91,"Lead times":29,"Order quantities":53},
  {"Product type":"haircare","SKU":"SKU61","Price":52.6251,"Availability":39,"Number of products sold":77,"Revenue generated":4931.5668,"Customer demographics":"Unknown","Stock levels":71,"Lead times":22,"Order quantities":33},
  {"Product type":"cosmetics","SKU":"SKU62","Price":30.9488,"Availability":46,"Number of products sold":417,"Revenue generated":8566.9606,"Customer demographics":"Unknown","Stock levels":62,"Lead times":11,"Order quantities":52},
  {"Product type":"skincare","SKU":"SKU63","Price":57.8934,"Availability":63,"Number of products sold":220,"Revenue generated":2349.8853,"Customer demographics":"Unknown","Stock levels":70,"Lead times":11,"Order quantities":16},
  {"Product type":"skincare","SKU":"SKU64","Price":83.6213,"Availability":2,"Number of products sold":634,"Revenue generated":6905.125,"Customer demographics":"Non-binary","Stock levels":71,"Lead times":30,"Order quantities":55},
  {"Product type":"cosmetics","SKU":"SKU65","Price":28.5322,"Availability":48,"Number of products sold":787,"Revenue generated":1328.7253,"Customer demographics":"Female","Stock levels":75,"Lead times":22,"Order quantities":67},
  {"Product type":"skincare","SKU":"SKU66","Price":23.2977,"Availability":79,"Number of products sold":626,"Revenue generated":7089.4747,"Customer demographics":"Female","Stock levels":13,"Lead times":17,"Order quantities":19},
  {"Product type":"skincare","SKU":"SKU67","Price":96.1583,"Availability":44,"Number of products sold":493,"Revenue generated":9650.2323,"Customer demographics":"Female","Stock levels":12,"Lead times":9,"Order quantities":71},
  {"Product type":"haircare","SKU":"SKU68","Price":68.7331,"Availability":37,"Number of products sold":159,"Revenue generated":1641.7124,"Customer demographics":"Male","Stock levels":0,"Lead times":8,"Order quantities":58},
  {"Product type":"haircare","SKU":"SKU69","Price":79.8832,"Availability":26,"Number of products sold":240,"Revenue generated":5041.5649,"Customer demographics":"Male","Stock levels":96,"Lead times":22,"Order quantities":53},
  {"Product type":"haircare","SKU":"SKU70","Price":47.9173,"Availability":41,"Number of products sold":156,"Revenue generated":6160.2073,"Customer demographics":"Unknown","Stock levels":10,"Lead times":12,"Order quantities":22},
  {"Product type":"cosmetics","SKU":"SKU71","Price":6.0052,"Availability":3,"Number of products sold":472,"Revenue generated":7698.436,"Customer demographics":"Non-binary","Stock levels":46,"Lead times":11,"Order quantities":27},
  {"Product type":"cosmetics","SKU":"SKU72","Price":14.5772,"Availability":37,"Number of products sold":417,"Revenue generated":4212.1211,"Customer demographics":"Unknown","Stock levels":83,"Lead times":15,"Order quantities":49},
  {"Product type":"haircare","SKU":"SKU73","Price":52.8473,"Availability":14,"Number of products sold":585,"Revenue generated":7962.2307,"Customer demographics":"Non-binary","Stock levels":76,"Lead times":8,"Order quantities":96},
  {"Product type":"skincare","SKU":"SKU74","Price":78.586,"Availability":31,"Number of products sold":645,"Revenue generated":4744.5357,"Customer demographics":"Male","Stock levels":20,"Lead times":29,"Order quantities":74},
  {"Product type":"skincare","SKU":"SKU75","Price":87.3193,"Availability":100,"Number of products sold":516,"Revenue generated":5048.504,"Customer demographics":"Non-binary","Stock levels":66,"Lead times":18,"Order quantities":88},
  {"Product type":"haircare","SKU":"SKU76","Price":36.115,"Availability":17,"Number of products sold":319,"Revenue generated":7915.5959,"Customer demographics":"Non-binary","Stock levels":77,"Lead times":3,"Order quantities":38},
  {"Product type":"haircare","SKU":"SKU77","Price":57.4497,"Availability":61,"Number of products sold":512,"Revenue generated":5709.9459,"Customer demographics":"Female","Stock levels":23,"Lead times":3,"Order quantities":75},
  {"Product type":"haircare","SKU":"SKU78","Price":23.3541,"Availability":31,"Number of products sold":158,"Revenue generated":8476.8146,"Customer demographics":"Female","Stock levels":5,"Lead times":4,"Order quantities":51},
  {"Product type":"haircare","SKU":"SKU79","Price":53.4394,"Availability":77,"Number of products sold":274,"Revenue generated":6912.6027,"Customer demographics":"Male","Stock levels":27,"Lead times":12,"Order quantities":21},
  {"Product type":"skincare","SKU":"SKU80","Price":89.0777,"Availability":74,"Number of products sold":918,"Revenue generated":8858.3678,"Customer demographics":"Male","Stock levels":53,"Lead times":10,"Order quantities":19},
  {"Product type":"haircare","SKU":"SKU81","Price":72.4109,"Availability":46,"Number of products sold":334,"Revenue generated":2025.441,"Customer demographics":"Female","Stock levels":52,"Lead times":29,"Order quantities":75},
  {"Product type":"skincare","SKU":"SKU82","Price":17.0349,"Availability":43,"Number of products sold":326,"Revenue generated":7778.929,"Customer demographics":"Unknown","Stock levels":35,"Lead times":14,"Order quantities":71},
  {"Product type":"haircare","SKU":"SKU83","Price":45.9503,"Availability":68,"Number of products sold":713,"Revenue generated":3069.4292,"Customer demographics":"Female","Stock levels":64,"Lead times":2,"Order quantities":66},
  {"Product type":"haircare","SKU":"SKU84","Price":27.7178,"Availability":28,"Number of products sold":190,"Revenue generated":4517.8611,"Customer demographics":"Unknown","Stock levels":48,"Lead times":17,"Order quantities":79},
  {"Product type":"cosmetics","SKU":"SKU85","Price":76.962,"Availability":56,"Number of products sold":625,"Revenue generated":8639.0222,"Customer demographics":"Unknown","Stock levels":15,"Lead times":18,"Order quantities":66},
  {"Product type":"skincare","SKU":"SKU86","Price":19.9982,"Availability":85,"Number of products sold":105,"Revenue generated":6241.7379,"Customer demographics":"Unknown","Stock levels":47,"Lead times":29,"Order quantities":8},
  {"Product type":"haircare","SKU":"SKU87","Price":80.4215,"Availability":14,"Number of products sold":242,"Revenue generated":8858.3678,"Customer demographics":"Male","Stock levels":5,"Lead times":7,"Order quantities":55},
  {"Product type":"cosmetics","SKU":"SKU88","Price":75.2704,"Availability":34,"Number of products sold":737,"Revenue generated":7547.2822,"Customer demographics":"Female","Stock levels":82,"Lead times":21,"Order quantities":40},
  {"Product type":"cosmetics","SKU":"SKU89","Price":79.8984,"Availability":79,"Number of products sold":141,"Revenue generated":9490.289,"Customer demographics":"Non-binary","Stock levels":29,"Lead times":29,"Order quantities":91},
  {"Product type":"skincare","SKU":"SKU90","Price":13.8819,"Availability":56,"Number of products sold":320,"Revenue generated":8021.4724,"Customer demographics":"Male","Stock levels":66,"Lead times":18,"Order quantities":8},
  {"Product type":"cosmetics","SKU":"SKU91","Price":6.7033,"Availability":82,"Number of products sold":916,"Revenue generated":6895.5171,"Customer demographics":"Unknown","Stock levels":98,"Lead times":26,"Order quantities":82},
  {"Product type":"cosmetics","SKU":"SKU92","Price":72.8707,"Availability":73,"Number of products sold":29,"Revenue generated":6099.9441,"Customer demographics":"Unknown","Stock levels":86,"Lead times":17,"Order quantities":66},
  {"Product type":"haircare","SKU":"SKU93","Price":69.2908,"Availability":3,"Number of products sold":114,"Revenue generated":3403.5163,"Customer demographics":"Female","Stock levels":26,"Lead times":12,"Order quantities":32},
  {"Product type":"cosmetics","SKU":"SKU94","Price":3.4375,"Availability":27,"Number of products sold":987,"Revenue generated":7888.3565,"Customer demographics":"Unknown","Stock levels":77,"Lead times":12,"Order quantities":55},
  {"Product type":"haircare","SKU":"SKU95","Price":77.9039,"Availability":65,"Number of products sold":672,"Revenue generated":7386.364,"Customer demographics":"Unknown","Stock levels":15,"Lead times":14,"Order quantities":26},
  {"Product type":"cosmetics","SKU":"SKU96","Price":72.465,"Availability":69,"Number of products sold":324,"Revenue generated":7698.436,"Customer demographics":"Non-binary","Stock levels":25,"Lead times":9,"Order quantities":98},
  {"Product type":"haircare","SKU":"SKU97","Price":23.4882,"Availability":64,"Number of products sold":33,"Revenue generated":4566.5098,"Customer demographics":"Unknown","Stock levels":28,"Lead times":2,"Order quantities":70},
  {"Product type":"skincare","SKU":"SKU98","Price":28.0007,"Availability":45,"Number of products sold":347,"Revenue generated":2744.5348,"Customer demographics":"Female","Stock levels":53,"Lead times":13,"Order quantities":14},
  {"Product type":"haircare","SKU":"SKU99","Price":68.5178,"Availability":56,"Number of products sold":917,"Revenue generated":9175.8657,"Customer demographics":"Unknown","Stock levels":64,"Lead times":29,"Order quantities":27}
];

const todayEl = document.getElementById("today");
if (todayEl) {
  todayEl.textContent = new Date().toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

const navButtons = document.querySelectorAll(".nav");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("pageTitle");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    pages.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const targetPage = document.getElementById(btn.dataset.page);
    if (targetPage) targetPage.classList.add("active");

    if (pageTitle) {
      const labelSpan = btn.querySelector("span");
      pageTitle.textContent = labelSpan ? labelSpan.textContent.trim() : btn.textContent.trim();
    }
  });
});

function renderSupplyChainDashboard(rows) {
  if (!rows.length) return;

  const totalRevenue = rows.reduce((sum, r) => sum + Number(r["Revenue generated"] || 0), 0);
  const totalSold = rows.reduce((sum, r) => sum + Number(r["Number of products sold"] || 0), 0);
  const stockValue = rows.reduce(
    (sum, r) => sum + Number(r["Price"] || 0) * Number(r["Stock levels"] || 0),
    0
  );
  const totalStockUnits = rows.reduce((sum, r) => sum + Number(r["Stock levels"] || 0), 0);
  const lowStockRows = rows.filter((r) => Number(r["Stock levels"] || 0) <= 15);
  const avgLeadTime =
    rows.reduce((sum, r) => sum + Number(r["Lead times"] || 0), 0) / rows.length;
  const totalOrderQty = rows.reduce((sum, r) => sum + Number(r["Order quantities"] || 0), 0);

  const sRevenue = document.getElementById("sRevenue");
  const sSold = document.getElementById("sSold");
  const sValue = document.getElementById("sValue");
  const sLow = document.getElementById("sLow");
  const totalUnitsEl = document.getElementById("totalUnits");

  if (sRevenue) sRevenue.textContent = `$${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  if (sSold) sSold.textContent = totalSold.toLocaleString();
  if (sValue) sValue.textContent = `$${stockValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  if (sLow) sLow.textContent = String(lowStockRows.length);
  if (totalUnitsEl) totalUnitsEl.textContent = totalStockUnits.toLocaleString();

  const categoryStats = {};
  const demoRevenue = {};

  rows.forEach((r) => {
    const type = r["Product type"] || "Unknown";
    if (!categoryStats[type]) {
      categoryStats[type] = { revenue: 0, stock: 0, leadSum: 0, count: 0, orderQty: 0 };
    }
    categoryStats[type].revenue += Number(r["Revenue generated"] || 0);
    categoryStats[type].stock += Number(r["Stock levels"] || 0);
    categoryStats[type].leadSum += Number(r["Lead times"] || 0);
    categoryStats[type].orderQty += Number(r["Order quantities"] || 0);
    categoryStats[type].count += 1;

    const demo = r["Customer demographics"] || "Unknown";
    demoRevenue[demo] = (demoRevenue[demo] || 0) + Number(r["Revenue generated"] || 0);
  });

  const barsEl = document.getElementById("bars");
  if (barsEl) {
    const entries = Object.entries(categoryStats);
    const maxRev = Math.max(...entries.map(([, v]) => v.revenue), 1);
    barsEl.innerHTML = entries
      .map(([type, stats]) => {
        const pct = Math.max(6, Math.round((stats.revenue / maxRev) * 100));
        const valLabel = `$${(stats.revenue / 1000).toFixed(1)}k`;
        return `
          <div class="bar-col">
            <span>${valLabel}</span>
            <div class="bar" style="height: ${pct}%"></div>
            <span>${type}</span>
          </div>
        `;
      })
      .join("");
  }

  const legendEl = document.getElementById("legend");
  if (legendEl) {
    const palette = ["#7c5cff", "#27b5f5", "#35c98a", "#f5a524"];
    legendEl.innerHTML = Object.entries(categoryStats)
      .map(([type, stats], i) => {
        const color = palette[i % palette.length];
        return `<li><span class="dot" style="background:${color}"></span>${type}: <b>${stats.stock} units</b></li>`;
      })
      .join("");
  }

  const alertsEl = document.getElementById("alerts");
  if (alertsEl) {
    const lowest = [...lowStockRows]
      .sort((a, b) => Number(a["Stock levels"]) - Number(b["Stock levels"]))
      .slice(0, 5);

    alertsEl.innerHTML = lowest.length
      ? lowest
          .map(
            (r) => `
          <li>
            <span>${r.SKU} (${r["Product type"]})</span>
            <span class="badge low">${r["Stock levels"]} left</span>
          </li>
        `
          )
          .join("")
      : `<li class="empty">No low stock SKUs</li>`;
  }

  const topEl = document.getElementById("top");
  if (topEl) {
    const topSkus = [...rows]
      .sort((a, b) => Number(b["Number of products sold"] || 0) - Number(a["Number of products sold"] || 0))
      .slice(0, 5);

    topEl.innerHTML = topSkus
      .map(
        (r, idx) => `
        <li>
          <span>#${idx + 1} ${r.SKU} (${r["Product type"]})</span>
          <b>${Number(r["Number of products sold"]).toLocaleString()} sold</b>
        </li>
      `
      )
      .join("");
  }

  const insightsEl = document.getElementById("supplyChainInsights");
  if (insightsEl) {
    insightsEl.innerHTML = `
      <li><span>Average Lead Time</span><b>${avgLeadTime.toFixed(1)} days</b></li>
      <li><span>Total Order Quantities</span><b>${totalOrderQty.toLocaleString()} units</b></li>
      <li><span>Tracked SKUs</span><b>${rows.length}</b></li>
    `;
  }

  const demoEl = document.getElementById("demoBreakdown");
  if (demoEl) {
    demoEl.innerHTML = Object.entries(demoRevenue)
      .sort((a, b) => b[1] - a[1])
      .map(
        ([demo, rev]) =>
          `<li><span>${demo}</span><b>$${rev.toLocaleString(undefined, { maximumFractionDigits: 2 })}</b></li>`
      )
      .join("");
  }
}

renderSupplyChainDashboard(SUPPLY_CHAIN_DATA);
function loadExcelFromServer(filePath = "supply_chain_data.xlsx") {
  if (window.location.protocol === "file:" || typeof XLSX === "undefined") {
    renderSupplyChainDashboard(SUPPLY_CHAIN_DATA);
    return;
  }

  fetch(`${filePath}?t=${Date.now()}`)
    .then((res) => {
      if (!res.ok) throw new Error("Excel file not found");
      return res.arrayBuffer();
    })
    .then((buffer) => {
      const workbook = XLSX.read(buffer, { type: "array" });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: "" }).filter((r) => {
        const clean = {};
        Object.keys(r).forEach((k) => {
          if (k && !k.startsWith("Unnamed")) clean[k] = r[k];
        });
        return Object.keys(clean).length > 0;
      });
      renderSupplyChainDashboard(rows.length ? rows : SUPPLY_CHAIN_DATA);
    })
    .catch(() => {
      renderSupplyChainDashboard(SUPPLY_CHAIN_DATA);
    });
}

loadExcelFromServer("supply_chain_data");