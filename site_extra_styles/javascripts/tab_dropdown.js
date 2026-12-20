// 顶部标签页悬停下拉预览菜单（支持二级→三级子菜单，三级带链接）
// 此文件由 hooks/generate_dropdown.py 自动生成，请勿手动编辑
// 如需修改 UI 逻辑，请编辑 hooks/tab_dropdown.tpl.js
(function () {
  var tabData = {"北方菜": [{"name": "总览", "path": "north/", "pages": []}, {"name": "北京菜", "path": "north/beijing/", "pages": []}, {"name": "东北菜", "path": "north/dongbei/", "pages": []}, {"name": "内蒙古", "path": "north/neimenggu/", "pages": []}, {"name": "豫菜（河南）", "path": "north/henan/", "pages": []}, {"name": "陕北", "path": "north/shaanbei/", "pages": []}, {"name": "甘肃", "path": "north/gansu/", "pages": []}, {"name": "新疆", "path": "north/xinjiang/", "pages": []}], "南方菜": [{"name": "总览", "path": "south/", "pages": []}, {"name": "淮扬菜", "path": "south/huaiyang/", "pages": []}, {"name": "本帮菜（上海）", "path": "south/shanghai/", "pages": []}, {"name": "浙江·台州", "path": "south/zhejiang/", "pages": []}, {"name": "徽菜（安徽）", "path": "south/anhui/", "pages": []}, {"name": "鄂菜（湖北）", "path": "south/hubei/", "pages": []}, {"name": "湘菜（湖南）", "path": "south/hunan/", "pages": []}, {"name": "川菜（四川）", "path": "south/sichuan/", "pages": []}, {"name": "重庆菜", "path": "south/chongqing/", "pages": []}, {"name": "黔菜（贵州）", "path": "south/guizhou/", "pages": []}, {"name": "滇菜（云南）", "path": "south/yunnan/", "pages": []}, {"name": "桂菜（广西）", "path": "south/guangxi/", "pages": []}, {"name": "粤菜·广府（广东）", "path": "south/guangdong/", "pages": []}, {"name": "闽菜（福建）", "path": "south/fujian/", "pages": []}, {"name": "陕南", "path": "south/shaannan/", "pages": []}], "西洋美食": [{"name": "总览", "path": "foreign-west/", "pages": []}, {"name": "土耳其菜", "path": "foreign-west/turkey/", "pages": []}, {"name": "法国菜", "path": "foreign-west/france/", "pages": []}, {"name": "德国菜", "path": "foreign-west/germany/", "pages": []}, {"name": "美国菜", "path": "foreign-west/usa/", "pages": []}, {"name": "加勒比菜", "path": "foreign-west/caribbean/", "pages": []}, {"name": "墨西哥菜", "path": "foreign-west/mexico/", "pages": []}], "东洋美食": [{"name": "总览", "path": "foreign-east/", "pages": []}, {"name": "日本料理", "path": "foreign-east/japan/", "pages": []}, {"name": "韩国料理", "path": "foreign-east/korea/", "pages": []}, {"name": "太平洋料理", "path": "foreign-east/pacific/", "pages": []}], "蒸馏酒": [{"name": "总览", "path": "distilled/", "pages": []}, {"name": "中国白酒", "path": "distilled/baijiu/", "pages": []}, {"name": "日本烧酎", "path": "distilled/shochu/", "pages": []}, {"name": "威士忌", "path": "distilled/whisky/", "pages": []}, {"name": "白兰地", "path": "distilled/brandy/", "pages": []}, {"name": "伏特加", "path": "distilled/vodka/", "pages": []}, {"name": "金酒", "path": "distilled/gin/", "pages": []}, {"name": "朗姆酒", "path": "distilled/rum/", "pages": []}, {"name": "龙舌兰", "path": "distilled/tequila/", "pages": []}, {"name": "利口酒", "path": "distilled/liqueur/", "pages": []}], "发酵酒": [{"name": "总览", "path": "fermented/", "pages": []}, {"name": "红葡萄酒", "path": "fermented/red-wine/", "pages": []}, {"name": "白葡萄酒", "path": "fermented/white-wine/", "pages": []}, {"name": "香槟", "path": "fermented/champagne/", "pages": []}, {"name": "清酒", "path": "fermented/sake/", "pages": []}], "低度酒": [{"name": "总览", "path": "low-abv/", "pages": []}, {"name": "啤酒", "path": "low-abv/beer/", "pages": []}]};

  if (typeof tabData === "undefined") return;

  function getBase() {
    var path = window.location.pathname;
    var match = path.match(/^(\/cuisine-drink-notes\/)/);
    return match ? match[1] : "/cuisine-drink-notes/";
  }

  var currentDropdown = null;
  var currentTab = null;
  var currentSubMenu = null;

  function hideAll() {
    if (currentSubMenu) { currentSubMenu.remove(); currentSubMenu = null; }
    if (currentDropdown) { currentDropdown.remove(); currentDropdown = null; currentTab = null; }
  }

  function hideSubMenu() {
    if (currentSubMenu) { currentSubMenu.remove(); currentSubMenu = null; }
  }

  function showSubMenu(itemEl, pages, base, parentRect) {
    hideSubMenu();
    var sub = document.createElement("div");
    sub.className = "tab-dropdown tab-submenu";
    pages.forEach(function (p) {
      var a = document.createElement("a");
      a.className = "tab-dropdown__item";
      a.textContent = p[0];
      a.href = base + p[1];
      sub.appendChild(a);
    });
    var itemRect = itemEl.getBoundingClientRect();
    sub.style.position = "fixed";
    sub.style.top = itemRect.top + "px";
    sub.style.left = parentRect.right + 2 + "px";
    document.body.appendChild(sub);
    currentSubMenu = sub;
  }

  function show(link, sections) {
    if (currentTab === link) return;
    hideAll();
    currentTab = link;
    var base = getBase();
    var rect = link.getBoundingClientRect();
    var el = document.createElement("div");
    el.className = "tab-dropdown";
    sections.forEach(function (sec) {
      var a = document.createElement("a");
      a.className = "tab-dropdown__item";
      a.textContent = sec.name;
      a.href = sec.path ? base + sec.path : (link.getAttribute("href") || link.href);
      if (sec.pages && sec.pages.length > 0) {
        a.classList.add("has-submenu");
        a.addEventListener("mouseenter", function () {
          showSubMenu(a, sec.pages, base, el.getBoundingClientRect());
        });
      } else {
        a.addEventListener("mouseenter", hideSubMenu);
      }
      el.appendChild(a);
    });
    el.style.position = "fixed";
    el.style.top = rect.bottom + "px";
    el.style.left = rect.left + rect.width / 2 + "px";
    el.style.transform = "translateX(-50%)";
    document.body.appendChild(el);
    currentDropdown = el;
  }

  function init() {
    var tabsBar = document.querySelector(".md-tabs");
    if (!tabsBar || tabsBar.getAttribute("data-dd")) return;
    tabsBar.setAttribute("data-dd", "1");

    document.querySelectorAll(".md-tabs__link").forEach(function (link) {
      var text = link.textContent.trim();
      var sections = tabData[text];
      if (!sections) return;
      link.addEventListener("mouseenter", function () { show(link, sections); });
    });

    document.addEventListener("mousemove", function (e) {
      if (!currentDropdown) return;
      var tbr = document.querySelector(".md-tabs").getBoundingClientRect();
      var ddr = currentDropdown.getBoundingClientRect();
      var inTabs = e.clientY >= tbr.top && e.clientY <= tbr.bottom + 4
                   && e.clientX >= tbr.left && e.clientX <= tbr.right;
      var inDd = e.clientY >= ddr.top - 4 && e.clientY <= ddr.bottom
                 && e.clientX >= ddr.left && e.clientX <= ddr.right;
      var inSub = false;
      if (currentSubMenu) {
        var sr = currentSubMenu.getBoundingClientRect();
        inSub = e.clientY >= sr.top && e.clientY <= sr.bottom
                && e.clientX >= sr.left - 4 && e.clientX <= sr.right;
      }
      if (!inTabs && !inDd && !inSub) hideAll();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  if (typeof document$ !== "undefined") {
    document$.subscribe(function () { init(); });
  }
})();
