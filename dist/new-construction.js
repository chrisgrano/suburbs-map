/* chrisgrano.com new construction widgets \u2014 built 2026-12-21 from new-construction/src. Do not edit here. */
(function(){
'use strict';
if(window.__ncLoaded)return;window.__ncLoaded=1;
var DATA_URL=window.NC_DATA_URL||"https://cdn.jsdelivr.net/gh/chrisgrano/suburbs-map@main/new-construction/communities.json";
var CSS=":host{all:initial;display:block;font-family:'Open Sans',Arial,sans-serif;color:#1E2A33;-webkit-font-smoothing:antialiased}*{box-sizing:border-box}a{color:#1E2A33;text-decoration:none}a:hover{color:#8A6A35}button{font:inherit;cursor:pointer}.k{font-family:Montserrat,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;color:#5B6670;text-transform:uppercase}.gold{color:#8A6A35}.serif{font-family:'Cormorant Garamond',Georgia,serif}.pill{padding:10px 16px;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.04em;background:#fff;color:#1E2A33;border:1.5px solid #D8CDB9}.pill[aria-pressed=true]{background:#1E2A33;color:#fff;border-color:#1E2A33}.frow{display:grid;grid-template-columns:104px minmax(0,1fr);align-items:start;gap:8px}.frow .k{padding-top:12px}.pills{display:flex;flex-wrap:wrap;gap:8px}.filters{display:flex;flex-direction:column;gap:14px}.top{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:12px;margin-bottom:18px;font-family:Montserrat,Arial,sans-serif;font-size:13px;font-weight:600;color:#5B6670}.chipx{padding:8px 14px;background:#1E2A33;color:#fff;border:0;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:700}.wrap{margin-top:28px;display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start}.mapcol{flex:1.4 1 520px;min-width:0}.map{position:relative;width:100%;aspect-ratio:953/1400;border-radius:20px;overflow:hidden;border:1px solid #E4DED4;background:#DCE6EA}.map svg{position:absolute;inset:0;width:100%;height:100%;display:block}.pin{position:absolute;transform:translate(-50%,-50%);width:26px;height:26px;padding:0;border:0;background:transparent;display:flex;align-items:center;justify-content:center;z-index:3}.pin .dot{display:block;width:13px;height:13px;border-radius:50%;background:#1E2A33;border:2.5px solid #C9A96E;box-shadow:0 2px 6px rgba(30,42,51,.35);transition:transform .15s}.pin.soon{z-index:2}.pin.soon .dot{background:#fff}.pin:hover .dot,.pin:focus-visible .dot{transform:scale(1.3)}.pin.on{z-index:6}.pin.on .dot{width:22px;height:22px;outline:3px solid rgba(201,169,110,.45)}.tip{position:absolute;z-index:1;bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:2px;padding:5px 9px;background:#1E2A33;color:#fff;border-radius:6px;white-space:nowrap;font-family:Montserrat,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:.03em;opacity:0;pointer-events:none;transition:opacity .15s}.pin.low .tip{bottom:auto;top:100%}.pin:hover,.pin:focus-visible{z-index:20}.pin:hover .tip,.pin:focus-visible .tip{opacity:1}.legend{position:absolute;left:14px;bottom:14px;padding:11px 13px;background:rgba(255,255,255,.94);border-radius:12px;display:flex;flex-direction:column;gap:6px;font-size:12px;color:#33414C}.legend span{display:flex;align-items:center;gap:8px}.lg{width:12px;height:12px;border-radius:50%;background:#1E2A33;border:2.5px solid #C9A96E}.lg.o{background:#fff}aside{flex:1 1 360px;min-width:0;display:flex;flex-direction:column;gap:16px}.card{background:#fff;border:1px solid #EAE3D7;border-radius:18px;box-shadow:0 18px 40px rgba(30,42,51,.10);padding:24px;display:flex;flex-direction:column;gap:8px}.card h3{margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:34px;line-height:1.05}.badge{padding:4px 10px;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;background:#1E2A33;color:#F3E6CC}.badge.now{background:#EEF2F4;color:#33414C}.badge.soon{background:#fff;color:#8A6A35;border:1.5px solid #C9A96E}.x{width:32px;height:32px;border:1px solid #E4DED4;background:#fff;border-radius:50%;font-size:16px;color:#5B6670}.price{display:flex;align-items:baseline;gap:8px;margin-top:6px}.price b{font-family:'Cormorant Garamond',Georgia,serif;font-size:32px;font-weight:600}.chips{display:flex;flex-wrap:wrap;gap:6px}.chips span{padding:4px 10px;background:#F3ECDF;border-radius:999px;font-size:12px;font-weight:600;color:#4A3A1E}.card p{margin:2px 0 0;font-size:15px;line-height:1.6;color:#33414C}.hs{margin-top:8px;padding-top:14px;border-top:1px solid #F0EAE0;display:flex;flex-direction:column;gap:10px}.hh{display:flex;justify-content:space-between;align-items:baseline;gap:10px}.hc{font-size:13px;font-weight:600;color:#5B6670}.card p.hn{margin:0;font-size:14px;color:#5B6670}.hm{display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;align-items:center;padding:8px;margin:0 -8px;border-radius:12px;transition:background .15s}.hm:hover{background:#FBF7F0;color:#1E2A33}.hp{display:block;height:84px;border-radius:9px;overflow:hidden;background:#F3ECDF}.hp img{width:100%;height:100%;object-fit:cover;display:block}.hd{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:13px;line-height:1.4;color:#33414C}.hd b{font-family:'Cormorant Garamond',Georgia,serif;font-size:22px;font-weight:600;line-height:1.1;color:#1E2A33;font-variant-numeric:lining-nums}.hd small{font-size:11px;line-height:1.4;color:#5B6670}.hd .br{height:11px;width:auto;vertical-align:-1px;margin-left:0}.ha{align-self:flex-start}.ctas{margin-top:10px;padding-top:14px;border-top:1px solid #F0EAE0;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}.btn{display:inline-block;padding:12px 18px;background:#1E2A33;color:#fff;border:0;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.06em}.btn:hover{color:#fff;background:#2c3c48}.link{background:none;border:0;padding:0;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px;color:#1E2A33}.hint{padding:24px;background:#1E2A33;color:#fff;border-radius:18px}.hint b{display:block;font-family:'Cormorant Garamond',Georgia,serif;font-size:28px;font-weight:600;line-height:1.1}.hint p{margin:8px 0 0;font-size:14px;line-height:1.6;color:#D5DBE0}.list{position:relative;background:#fff;border:1px solid #EAE3D7;border-radius:18px;overflow:hidden}.scroll{max-height:560px;overflow-y:auto;padding:6px 0 44px;scrollbar-width:none}.scroll::-webkit-scrollbar{display:none}.row{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 20px;border:0;border-bottom:1px solid #F3EEE6;text-align:left;color:#1E2A33;background:#fff}.row:hover{background:#FBF7F0}.row[aria-pressed=true]{background:#F3ECDF}.row b{display:block;font-family:'Cormorant Garamond',Georgia,serif;font-size:21px;font-weight:600;line-height:1.15}.row small{display:block;margin-top:2px;font-size:13px;color:#5B6670}.row i{flex:0 0 auto;font-style:normal;font-family:Montserrat,Arial,sans-serif;font-size:13px;font-weight:700}.fade{position:absolute;left:0;right:0;bottom:0;height:64px;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 70%);display:flex;align-items:flex-end;justify-content:center;padding-bottom:10px;pointer-events:none;font-family:Montserrat,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:.12em;color:#8A6A35}.fade.hide{display:none}.none{padding:22px;font-size:15px;line-height:1.6}.fine{margin:22px 0 0;font-size:13px;line-height:1.6;color:#5B6670}.cs{display:flex;flex-wrap:wrap;gap:40px;padding:56px clamp(22px,4vw,56px);background:#1E2A33;color:#fff;border-radius:24px}.cs .l{flex:1.5 1 560px;min-width:0}.cs h2{margin:12px 0 0;font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(36px,4vw,48px);line-height:1.05}.cs .sub{margin:12px 0 0;font-size:16px;line-height:1.7;color:#D5DBE0}.cs .k{color:#C9A96E}.cl{margin-top:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));column-gap:32px}.ci{display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;padding:14px 0;border-top:1px solid rgba(255,255,255,.14)}.ci .st{display:inline-block;padding:4px 9px;border:1px solid #C9A96E;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-size:10px;font-weight:700;letter-spacing:.08em;color:#E2CFA6}.ci b{font-family:'Cormorant Garamond',Georgia,serif;font-size:23px;font-weight:600;line-height:1.15}.ci small{display:block;margin-top:3px;font-size:13px;line-height:1.5;color:#C3CBD2}.wl{flex:1 1 320px;min-width:0;align-self:flex-start;background:#F7F4EF;color:#1E2A33;border-radius:18px;padding:28px;display:flex;flex-direction:column;gap:12px}.wl .t{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;line-height:1.1}.wl p{margin:0;font-size:14px;line-height:1.6;color:#33414C}label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:600;color:#1E2A33}input,select,textarea{padding:13px 14px;border:1px solid #D8CDB9;border-radius:10px;font:inherit;font-size:15px;font-weight:400;background:#fff;color:#1E2A33}textarea{min-height:80px;resize:vertical}.go{margin-top:4px;padding:16px;background:#1E2A33;color:#fff;border:0;border-radius:999px;font-family:Montserrat,Arial,sans-serif;font-weight:700;font-size:13px;letter-spacing:.08em}.go[disabled]{opacity:.6}.ok{padding:14px;background:#E9F1E6;border-radius:12px;font-size:14px;font-weight:600;color:#24502A}.err{padding:12px;background:#FBEAEA;border-radius:12px;font-size:13px;color:#7A1F1F}.small{font-size:12px;line-height:1.5;color:#5B6670;font-weight:400}.bg{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:20px}.bc{text-align:left;display:flex;flex-direction:column;gap:10px;padding:26px;background:#fff;border:1px solid #EAE3D7;border-radius:16px;color:#1E2A33;transition:transform .25s,box-shadow .25s}.bc:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(30,42,51,.14);color:#1E2A33}.bc b{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;line-height:1.05}.bc span{font-size:15px;line-height:1.6;color:#33414C}.bc em{margin-top:auto;padding-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 10px;white-space:nowrap;border-top:1px solid #F0EAE0;font-style:normal;font-family:Montserrat,Arial,sans-serif;font-size:12px;font-weight:700;letter-spacing:.06em;color:#8A6A35}.mf,.scrim{display:none}.mg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px 10px}select{appearance:none;-webkit-appearance:none;padding-right:34px;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%238A6A35' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E\") no-repeat right 13px center;text-overflow:ellipsis}.fs{gap:5px;font-family:Montserrat,Arial,sans-serif;font-size:11px;font-weight:700;letter-spacing:.06em;color:#5B6670;min-width:0}.fs select{width:100%;height:48px;padding-top:0;padding-bottom:0;font-family:'Open Sans',Arial,sans-serif;font-size:16px;font-weight:600;letter-spacing:0}.fs.set select{border-color:#C9A96E;background-color:#FBF7F0}.mr{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}.sw{display:flex;align-items:center;gap:10px;padding:8px 0;border:0;background:none;font-size:15px;font-weight:600;color:#1E2A33}.sw i{position:relative;width:42px;height:24px;border-radius:99px;background:#CFC8BB;transition:background .15s}.sw i:after{content:\"\";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}.sw[aria-checked=true] i{background:#1E2A33}.sw[aria-checked=true] i:after{transform:translateX(18px)}.mc{font-size:15px;color:#5B6670}.mc b{color:#1E2A33}.seg{display:flex;padding:3px;background:#EAE3D7;border-radius:999px}.seg button{min-width:72px;height:38px;border:0;border-radius:999px;background:none;font-family:Montserrat,Arial,sans-serif;font-size:13px;font-weight:700;color:#5B6670}.seg button[aria-pressed=true]{background:#1E2A33;color:#fff}.ov{position:fixed;inset:0;z-index:2147483000;background:rgba(20,28,34,.55);display:flex;align-items:center;justify-content:center;padding:16px}.md{width:100%;overscroll-behavior:contain;max-width:540px;max-height:calc(100vh - 32px);overflow:auto;scrollbar-width:none;background:#F7F4EF;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:12px;box-shadow:0 30px 80px rgba(0,0,0,.3)}.md::-webkit-scrollbar{display:none}.md .t{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;line-height:1.1}.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}.two label{min-width:0;justify-content:flex-end}.md input,.md select{width:100%;min-width:0;height:48px;padding-top:0;padding-bottom:0}.tipbox{padding:12px 14px;background:#F3ECDF;border-radius:10px;font-size:13px;line-height:1.5;color:#4A3A1E}.tipbox[hidden]{display:none}.mh{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}@media (max-width:640px){.legend{left:8px;bottom:8px;padding:8px 10px;font-size:11px;gap:4px}.legend span:last-child{display:none}.bc{padding:22px}.bc b{font-size:27px}.frow{grid-template-columns:1fr}.frow .k{padding-top:0}.card h3{font-size:30px}.scroll{max-height:420px}.ci{grid-template-columns:1fr;gap:6px}}@media (max-width:720px){.top,.filters,.hint{display:none}.mf{display:flex;flex-direction:column;gap:10px;padding:16px;background:#fff;border:1px solid #EAE3D7;border-radius:18px}.mf .mr+.mr{padding-top:10px;border-top:1px solid #F0EAE0}.wrap{margin-top:14px;gap:14px}.mapcol,aside{flex:1 1 100%}.v-map .list,.v-list .mapcol{display:none}.scrim{display:block;position:fixed;inset:0;z-index:2147482000;background:rgba(20,28,34,.55)}aside>.card{position:fixed;left:0;right:0;bottom:0;z-index:2147482001;max-height:82vh;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;border-radius:22px 22px 0 0;padding:20px 20px calc(20px + env(safe-area-inset-bottom));box-shadow:0 -18px 50px rgba(20,28,34,.3)}.two.stk{grid-template-columns:1fr}aside>.card::-webkit-scrollbar{display:none}aside>.card .ctas{position:sticky;bottom:calc(-20px - env(safe-area-inset-bottom));margin:10px -20px calc(-20px - env(safe-area-inset-bottom));padding:14px 20px calc(16px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -10px 18px rgba(255,255,255,.9)}.x{width:40px;height:40px;flex:0 0 auto}.btn{padding:15px 20px}.row{padding:14px 16px}.scroll{max-height:62vh}input,select,textarea{font-size:16px}.ov{padding:0;align-items:flex-end}.md{max-width:none;max-height:92vh;border-radius:22px 22px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom))}}@media (max-width:400px){.md .two:has(input[type=tel]){grid-template-columns:1fr}}";
var BASEMAP="<svg viewBox=\"0 0 953 1400\" width=\"100%\" height=\"100%\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><rect width=\"953\" height=\"1400\" fill=\"#DCE6EA\"/><g fill=\"#FBF9F5\" stroke=\"#D8CDB9\" stroke-width=\"1.4\" stroke-linejoin=\"round\"><path d=\"M400 688 400 701 400 720 400 723 400 775 147 780 148 519 157 346 418 346 400 514 400 688Z\"/><path d=\"M-617 915 -619 915 -619 729 -617 598 -417 612 -105 608 -103 872 -273 871 -273 915 -617 915Z\"/><path d=\"M69 6 70 346 -104 348 -104 5 17 6 69 6Z\"/><path d=\"M157 346 148 519 147 780 146 780 147 869 -14 869 -103 872 -105 608 -104 348 70 346 157 346Z\"/><path d=\"M536 509 654 506 655 542 655 593 655 638 655 640 655 647 655 648 655 652 659 783 574 814 573 771 401 775 400 775 400 723 400 720 400 701 400 688 400 514 422 513 423 513 433 513 434 513 439 513 441 513 536 509Z\"/><path d=\"M325 1388 159 1392 152 1043 406 1037 408 1037 414 1298 416 1386 408 1386 325 1388Z\"/><path d=\"M948 1202 948 1334 948 1336 948 1340 948 1341 948 1346 948 1351 948 1360 948 1379 948 1475 948 1489 948 1490 497 1502 496 1502 419 1505 412 1505 411 1505 411 1476 409 1396 408 1386 416 1386 414 1298 587 1294 585 1208 948 1202Z\"/><path d=\"M401 775 404 907 408 1037 406 1037 152 1043 147 869 146 780 147 780 400 775 401 775Z\"/><path d=\"M-273 915 -273 871 -103 872 -14 869 147 869 152 1043 159 1392 -97 1394 -98 1572 -184 1574 -184 1395 -270 1396 -271 1190 -273 915Z\"/><path d=\"M253 1883 168 1883 161 1742 -11 1745 -96 1747 -98 1572 -97 1394 159 1392 325 1388 408 1386 409 1396 411 1476 411 1505 421 1882 253 1883Z\"/><path d=\"M369 5 393 5 434 4 446 4 447 4 448 246 447 346 419 346 418 346 157 346 70 346 69 6 218 5 245 5 252 5 285 5 369 5Z\"/><path d=\"M-104 348 -105 608 -417 612 -617 598 -617 570 -659 570 -660 563 -661 301 -444 298 -278 296 -277 350 -104 348Z\"/><path d=\"M948 1030 949 1046 948 1202 585 1208 587 1294 414 1298 408 1037 404 907 401 775 573 771 574 814 575 858 661 856 663 943 750 941 750 961 751 960 751 972 752 1030 806 1030 809 1030 854 1030 948 1030Z\"/><path d=\"M948 1763 948 1965 948 2008 948 2009 644 2014 508 2012 497 1502 948 1490 948 1588 948 1606 948 1619 948 1620 948 1646 948 1763Z\"/><path d=\"M735 -48 735 -30 737 -15 744 8 732 8 712 8 670 7 617 6 603 5 558 5 447 4 446 4 434 4 393 5 369 5 368 -111 455 -111 455 -170 740 -168 739 -165 737 -157 736 -153 734 -147 733 -144 730 -117 730 -116 730 -107 733 -96 733 -94 736 -87 736 -85 735 -81 734 -79 734 -77 735 -73 735 -72 735 -58 735 -52 735 -48Z\"/><path d=\"M1177 1258 1242 1214 1363 1280 1392 1263 1392 1270 1392 1328 1392 1329 1391 1588 1350 1662 1265 1662 1267 1763 1141 1763 1134 1281 1171 1264 1177 1258Z\"/><path d=\"M948 1202 949 1046 948 1030 949 937 949 877 949 868 949 865 949 808 949 797 950 792 952 790 956 796 959 803 964 808 989 827 995 824 1003 827 1008 831 1011 828 1013 829 1014 831 1016 833 1018 835 1018 839 1013 846 1020 854 1025 857 1046 863 1068 870 1098 877 1126 878 1133 880 1145 880 1174 876 1177 1258 1171 1264 1134 1281 1031 1338 948 1334 948 1202Z\"/><path d=\"M1134 1281 1141 1763 948 1763 948 1646 948 1620 948 1619 948 1606 948 1588 948 1490 948 1489 948 1475 948 1379 948 1360 948 1351 948 1346 948 1341 948 1340 948 1336 948 1334 1031 1338 1134 1281Z\"/><path d=\"M558 5 603 5 617 6 670 7 712 8 732 8 744 8 744 9 745 21 746 27 746 28 744 54 742 79 742 82 742 86 740 115 740 117 733 134 732 135 729 138 724 157 722 169 721 170 721 171 718 198 719 205 720 209 720 210 721 216 723 230 723 231 724 232 724 234 725 238 735 268 738 276 741 285 744 292 745 294 746 294 746 295 746 296 747 296 753 308 754 309 763 326 775 348 592 346 505 346 447 346 448 246 447 4 558 5Z\"/><path d=\"M950 792 949 797 949 808 949 865 949 868 949 877 949 937 948 1030 854 1030 809 1030 806 1030 752 1030 751 972 751 960 750 961 750 941 663 943 661 856 575 858 574 814 659 783 655 652 655 648 655 647 655 640 655 638 655 593 655 542 654 506 536 509 441 513 439 513 434 513 433 513 423 513 422 513 400 514 418 346 419 346 447 346 505 346 592 346 775 348 777 352 778 354 781 360 783 362 784 365 788 372 788 373 789 374 793 381 796 385 797 387 798 388 798 389 799 389 800 392 801 393 802 394 803 395 804 396 805 398 806 399 810 404 811 405 814 408 815 409 816 410 817 411 832 424 832 425 833 427 834 428 840 442 841 447 841 448 840 449 840 452 840 457 842 471 870 567 873 583 875 593 875 595 875 596 876 598 878 599 880 602 883 607 884 607 884 608 884 609 884 611 883 612 883 616 881 617 881 618 881 631 886 655 893 673 903 689 907 696 908 697 911 714 922 734 936 748 945 752 950 776 950 792Z\"/><path d=\"M69 -343 105 -343 192 -343 200 -343 367 -342 368 -111 369 5 285 5 252 5 245 5 218 5 69 6 17 6 17 -334 17 -343 21 -343 69 -343Z\"/></g><g fill=\"none\" stroke=\"#E2CFA6\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M638 3 630 -40 628 -106 629 -309 631 -334 644 -367 647 -466\"/><path d=\"M696 502 697 434 695 401 682 370 683 351 690 347 690 328 684 309 666 274 666 250 661 219 665 189 664 167 641 130 628 50 625 33 639 14 638 3\"/><path d=\"M696 502 641 481 626 470 567 443 513 432 372 431 254 366 192 345 36 276 -15 264 -70 266 -100 252 -118 250\"/><path d=\"M696 502 713 512 763 528 834 578 843 587 851 606 859 615 864 653\"/><path d=\"M635 655 647 644 656 623 652 573 655 564 682 557 696 502\"/><path d=\"M635 655 651 661 672 715\"/><path d=\"M703 745 735 703 744 705 767 696 864 653\"/><path d=\"M703 745 672 715\"/><path d=\"M-161 596 95 597 114 604 143 627 206 646 232 674 267 691 294 701 324 705 519 694 568 688 599 661 635 655\"/><path d=\"M864 653 871 668 863 712 864 726 931 809 949 853\"/><path d=\"M949 853 965 880 983 891 1062 899 1101 917 1114 934\"/><path d=\"M990 958 1021 957 1114 934\"/><path d=\"M948 948 990 958\"/><path d=\"M787 932 821 919 948 948\"/><path d=\"M787 932 829 884 818 868 809 866 796 840 765 816 727 764 703 745\"/><path d=\"M787 932 748 952 686 946 661 950 620 965 595 984 501 986 449 1012\"/><path d=\"M449 1012 448 990 461 969 462 922 474 903 472 863 515 814 575 769 672 715\"/><path d=\"M449 1012 430 1014 410 1035 369 1038 279 1110 259 1120 -1 1123 -69 1134 -192 1134\"/><path d=\"M383 2353 425 2299 447 2259 463 2169 484 2132 496 2099 513 2028 531 1985 535 1967 546 1943 550 1900 562 1882 575 1775 588 1761 588 1717 593 1712 593 1669 610 1625 630 1584 646 1577 665 1497 688 1424 716 1413 717 1346 696 1321 694 1285 725 1189 732 1144 757 1118 768 1099 787 993 787 932\"/><path d=\"M449 1012 456 1143 452 1184 430 1202 407 1254 359 1304 334 1340 285 1389 270 1394 264 1413 197 1490 192 1505 158 1549 96 1599 89 1657 64 1723 46 1756 42 1783 14 1841 -8 1848 -20 1881 -29 1891 -70 1922 -87 1943 -108 1960 -169 1964\"/><path d=\"M821 873 840 823 884 764\"/><path d=\"M665 179 696 246 722 321 758 380 771 446 784 547\"/><path d=\"M544 557 544 535 548 496 548 452 552 430 560 392 577 364 573 331 560 282\"/><path d=\"M575 443 573 483 578 507 576 542 605 560 615 572 627 573 653 595 655 619 676 630 720 628 736 625 764 628 822 624 867 624\"/><path d=\"M692 516 676 522 668 519\"/><path d=\"M567 564 568 551 576 542\"/></g><g font-family=\"Montserrat, sans-serif\" font-size=\"13\" font-weight=\"700\" letter-spacing=\"3\" fill=\"#B7AC98\" text-anchor=\"middle\"><text x=\"60\" y=\"550\">DEKALB</text><text x=\"298\" y=\"1250\">GRUNDY</text><text x=\"261\" y=\"170\">McHENRY</text><text x=\"573\" y=\"100\">LAKE</text><text x=\"223\" y=\"520\">KANE</text><text x=\"506\" y=\"640\">DUPAGE</text><text x=\"655\" y=\"530\">COOK</text><text x=\"223\" y=\"920\">KENDALL</text><text x=\"581\" y=\"1100\">WILL</text><text x=\"744\" y=\"1330\">KANKAKEE</text></g><g font-family=\"Montserrat, sans-serif\" font-size=\"10\" font-weight=\"700\" text-anchor=\"middle\"><g fill=\"#fff\" stroke=\"#C9A96E\" stroke-width=\"1.2\"></g></g><circle cx=\"863\" cy=\"620\" r=\"6\" fill=\"#1E2A33\"/><text x=\"851\" y=\"624\" text-anchor=\"end\" font-family=\"Cormorant Garamond, serif\" font-size=\"26\" font-weight=\"600\" fill=\"#1E2A33\">Chicago</text><text x=\"893\" y=\"350\" font-family=\"Cormorant Garamond, serif\" font-style=\"italic\" font-size=\"22\" fill=\"#6E8794\" transform=\"rotate(-90 893 350)\" text-anchor=\"middle\">Lake Michigan</text></svg>";
// New construction widgets for chrisgrano.com. Built into dist/new-construction.js by new-construction/build.js.
// Mounts:  <div data-nc="map"></div>  <div data-nc="coming"></div>  <div data-nc="builders"></div>
// Counts:  <span data-nc-count="communities|builders|soon"></span> anywhere on the page.
// Leads:   data-lead-endpoint="https://\u2026" on a mount (or window.NC_LEAD_ENDPOINT) receives a JSON POST.
var R = { west: "Western Suburbs", sw: "Southwest Suburbs", fox: "Fox Valley", nw: "Northwest Suburbs", north: "North & North Shore", south: "South Suburbs" };
var T = { sf: "Single-family", th: "Townhomes", ranch: "Ranch & villas", a55: "55+", custom: "Custom build" };
var SL = { coming_soon: "Coming soon", pre_sales: "Pre-sales", grand_opening: "Grand opening", model_open: "Model open", now_selling: "Now selling", final_homes: "Final homes" };
var SOON = { coming_soon: 1, pre_sales: 1 };
var X0 = -88.80, KX = 0.74314 * 1000 / 953 * 100, KY = 1000 / 1400 * 100;
var PHONE = "(630) 864-6449", TEL = "+16308646449";

function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var dataP = null;
function load() {
  if (!dataP) {
    var stamp = Math.floor(Date.now() / 3600000);
    dataP = fetch(DATA_URL + "?h=" + stamp, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(prep);
  }
  return dataP;
}
function prep(d) {
  d.list = d.communities.filter(function (c) { return c.status !== "sold_out"; }).map(function (c) {
    c.soon = !!SOON[c.status];
    c.statusLabel = c.builder === "Builder TBA" ? "Approved" : (SL[c.status] || "Now selling");
    c.px = (c.lng - X0) * KX; c.py = (42.5 - c.lat) * KY;
    return c;
  });
  var spots = {};
  d.list.forEach(function (c) { var k = Math.round(c.px * 3) + "," + Math.round(c.py * 3); (spots[k] = spots[k] || []).push(c); });
  Object.keys(spots).forEach(function (k) {
    var g = spots[k], n = g.length;
    g.forEach(function (c, i) { var r = n > 1 ? 7 + n * 2 : 0, a = 2 * Math.PI * i / n - Math.PI / 2; c.dx = Math.round(Math.cos(a) * r); c.dy = Math.round(Math.sin(a) * r); });
  });
  return d;
}
function addFonts() {
  if (document.querySelector('link[data-nc-fonts]')) return;
  var l = document.createElement("link"); l.rel = "stylesheet"; l.setAttribute("data-nc-fonts", "1");
  l.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Montserrat:wght@500;600;700&family=Open+Sans:wght@400;600&display=swap";
  document.head.appendChild(l);
}
function shadow(el) {
  var root = el.shadowRoot || el.attachShadow({ mode: "open" });
  root.innerHTML = "<style>" + CSS + "</style><div class=body></div>";
  return root;
}
function endpointFor(el) { return el.getAttribute("data-lead-endpoint") || window.NC_LEAD_ENDPOINT || ""; }

function post(ep, body) {
  var ctl = window.AbortController ? new AbortController() : null, t = ctl && setTimeout(function () { ctl.abort(); }, 75000);
  return fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
    .then(function (r) { if (t) clearTimeout(t); return r; }, function (e) { if (t) clearTimeout(t); throw e; });
}
var woke = {};
function wake(ep) {
  // The lead service sleeps when idle; nudge it awake as soon as a visitor opens the page.
  try { var o = new URL(ep, location.href).origin; if (woke[o]) return; woke[o] = 1; fetch(o + "/", { mode: "no-cors", cache: "no-store" }).catch(function () { }); } catch (e) { }
}

// ---------- lead form (modal) ----------
function openForm(root, host, o) {
  var ep = endpointFor(host);
  var ov = document.createElement("div"); ov.className = "ov";
  var fields = ep ? ((o.fields || "") +
    '<label>Name<input name=name autocomplete=name required></label>' +
    '<div class=two><label>Phone<input name=phone type=tel autocomplete=tel required></label>' +
    '<label>Email<input name=email type=email autocomplete=email required></label></div>' +
    (o.towns ? '<label>Towns you\'re considering<input name=towns placeholder="e.g. Naperville, Oswego, Plainfield"></label>' : "") +
    (o.timeframe ? '<label>When are you hoping to move?<select name=timeframe><option>Within 6 months</option><option>6\u201312 months</option><option>1\u20132 years</option><option>Just exploring</option></select></label>' : "") +
    '<input name=website tabindex=-1 autocomplete=off aria-hidden=true style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' +
    '<label><span>Anything we should know? <span class=small>(optional)</span></span><textarea name=message placeholder="' + esc(o.hint || "") + '"></textarea></label>' +
    '<div class=msg></div><button class=go type=submit>' + esc(o.button || "SEND") + '</button>' +
    '<span class=small>By sending this you agree that Chris Grano Home Specialists may call, text or email you about new construction. We never sell your information.</span>'
  ) : ('<p>Call or text Chris at <a href="tel:' + TEL + '"><b>' + PHONE + '</b></a> and mention ' + esc(o.community || "new construction") + '.</p>');
  ov.innerHTML = '<form class=md novalidate><div class=mh><div><div class="k gold">' + esc(o.kicker || "NEW CONSTRUCTION") + '</div><div class=t>' + esc(o.title) + '</div></div><button type=button class=x aria-label="Close">\u2715</button></div>' + (o.text ? '<p style="margin:0;font-size:15px;line-height:1.6;color:#33414C">' + esc(o.text) + '</p>' : "") + fields + '</form>';
  root.appendChild(ov);
  if (ep && o.setup) o.setup(ov.querySelector("form"), o);
  var f = ov.querySelector("form"), close = function () { ov.remove(); document.removeEventListener("keydown", key); };
  function key(e) { if (e.key === "Escape") close(); }
  document.addEventListener("keydown", key);
  ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
  ov.querySelector(".x").addEventListener("click", close);
  var first = f.querySelector(o.fields ? ".x" : "input"); if (first) setTimeout(function () { first.focus(); }, 30);
  if (!ep) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {}; [].forEach.call(f.elements, function (x) { if (x.name) v[x.name] = x.value.trim(); });
    var msg = f.querySelector(".msg"), digits = (v.phone || "").replace(/\D/g, "");
    if (!v.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || "") || digits.length < 10) { msg.innerHTML = '<div class=err>Please add your name, email and a 10-digit phone number.</div>'; return; }
    var btn = f.querySelector(".go"); btn.disabled = true; btn.textContent = "SENDING\u2026";
    var message = o.message ? o.message(v) : v.message || "";
    var body = { kind: "new-construction", intent: o.intent, community: o.community || "", builder: o.builder || "", town: o.town || "",
      name: v.name, email: v.email, phone: v.phone, towns: v.towns || "", timeframe: v.timeframe || "", message: message, website: v.website || "", page: location.href };
    post(ep, body).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      f.innerHTML = '<div class=mh><div class=t>' + esc(o.done || "Got it, thank you!") + '</div><button type=button class=x aria-label="Close">\u2715</button></div><p style="margin:0;font-size:15px;line-height:1.6;color:#33414C">' + esc(o.after || "Chris or someone on our team will reach out shortly.") + ' Need us sooner? Call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</p>';
      f.querySelector(".x").addEventListener("click", close);
    }).catch(function () {
      btn.disabled = false; btn.textContent = o.button || "SEND";
      msg.innerHTML = '<div class=err>That didn\'t go through. Please call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</div>';
    });
  });
}

// ---------- plan a model visit ----------
// Opened by any <a href="#plan-visit"> on the page (blank) or from a community card (builder and community filled in).
function openVisit(root, host, d, pick) {
  var list = d.list.filter(function (c) { return c.builder !== "Builder TBA"; });
  var opt = function (v, label, on) { return '<option value="' + esc(v) + '"' + (on ? " selected" : "") + '>' + esc(label) + '</option>'; };
  function communities(builder, id) {
    var row = function (c) { return opt(c.id, c.name + ", " + c.town + (c.soon ? " (coming soon)" : ""), c.id === id); };
    var by = function (b) { return list.filter(function (c) { return c.builder === b; }).sort(function (x, y) { return x.name.localeCompare(y.name); }).map(row).join(""); };
    return opt("", "Not sure yet, help me pick", !id) + (builder ? by(builder) : d.builders.map(function (b) { return '<optgroup label="' + esc(b.name) + '">' + by(b.name) + '</optgroup>'; }).join(""));
  }
  var now = new Date(), today = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  var o = {
    intent: "tour", kicker: "PLAN A MODEL VISIT", title: pick ? "Visit " + pick.name : "Which model are you visiting?",
    text: "Send this before you go. We'll register you with the builder as your agent and set up the visit.",
    button: "REQUEST MY VISIT", hint: "Who's coming with you, price range, must-haves, a home to sell first\u2026",
    done: "Got it. We're on it.", after: "We'll confirm your visit and register you with the builder. Please hold off on going until you hear from us, since many builders only honor your agent if we're registered first.",
    fields:
      '<div class="two stk"><label>Builder<select name=builder>' + opt("", "Any builder", !pick) + d.builders.map(function (b) { return opt(b.name, b.name, pick && pick.builder === b.name); }).join("") + '</select></label>' +
      '<label>Community<select name=community>' + communities(pick && pick.builder, pick && pick.id) + '</select></label></div>' +
      '<div class=two><label>Preferred day<input name=day type=date min="' + today + '"></label>' +
      '<label>Time<select name=time><option>Flexible</option><option>Morning</option><option>Afternoon</option><option>Early evening</option></select></label></div>' +
      '<div class=two><label>Been there yet?<select name=visited><option>No, first visit</option><option>Yes, visited</option><option>Registered online only</option></select></label>' +
      '<label>Working with an agent?<select name=agent><option>No</option><option>Yes, your team</option><option>Yes, another agent</option></select></label></div>' +
      '<div class=tipbox data-agent hidden>If you\'ve signed an agreement with another agent, they should be the one to register you with the builder.</div>',
    setup: function (f) {
      var b = f.elements.builder, c = f.elements.community;
      b.addEventListener("change", function () { var cur = list.filter(function (x) { return x.id === c.value; })[0]; c.innerHTML = communities(b.value, cur && (!b.value || cur.builder === b.value) ? cur.id : ""); });
      c.addEventListener("change", function () { var cur = list.filter(function (x) { return x.id === c.value; })[0]; if (cur && b.value !== cur.builder) { b.value = cur.builder; c.innerHTML = communities(cur.builder, cur.id); } });
      f.elements.agent.addEventListener("change", function () { f.querySelector("[data-agent]").hidden = this.selectedIndex !== 2; });
    },
    // The lead service files builder/community/town on their own; the visit details travel in the message so they land in the Lofty note.
    message: function (v) {
      var c = list.filter(function (x) { return x.id === v.community; })[0];
      o.community = c ? c.name : "Not sure yet"; o.builder = v.builder; o.town = c ? c.town : "";
      return ["Preferred day: " + (v.day ? fmtDate(v.day) : "not chosen"), "Time: " + v.time, "Been there: " + v.visited, "Has an agent: " + v.agent].concat(v.message ? ["Notes: " + v.message] : []).join(" | ");
    }
  };
  openForm(root, host, o);
}

// ---------- homes for sale (from the site's own home search) ----------
// Asks the Luxury Presence home search on this site for new-build MLS listings around a community's pin,
// then keeps the ones whose MLS subdivision matches the community. If the search changes or fails, the card just omits them.
var SEARCH_URL = window.NC_SEARCH_URL || "/federation";
var HOMES_Q = "query NcListings($filter: MlsListingsFilterInput, $p: MlsListingsPaginationInput, $s: [MlsListingsSortInput!], $o: MlsListingsOptionsInput) { mlsListings(filter: $filter, pagination: $p, sort: $s, options: $o) { total items { displayId lpListingSlug listPrice lpDisplayAddress lpShowAddress city bedroomsTotal lpTotalDecimalBath lpSqft lpPropertyType propertySubType newConstructionYn subdivisionName latitude longitude listOfficeName lpPrimaryPhoto { photoUrl smallUrl } } } }";
var SMALL = " the at of in on by and a ii ", GENERIC = " estates towns homes single family villas villa ranch ranches collection duplexes del webb traditional freedom north subdivision ";
function words(n) {
  return String(n || "").toLowerCase().replace(/['\u2019]/g, "").replace(/\b(townhomes?|townhouses?|townes?|town)\b/g, "towns").replace(/\bestate\b/g, "estates").split(/[^a-z0-9]+/).filter(function (w) { return w && SMALL.indexOf(" " + w + " ") < 0; });
}
function full(n) { return words(n).join(" "); }
function core(n) { return words(n).filter(function (w) { return GENERIC.indexOf(" " + w + " ") < 0; }); }
function kmApart(a, b) { return Math.sqrt(Math.pow((a.lat - b.latitude) * 111, 2) + Math.pow((a.lng - b.longitude) * 83, 2)); }
// Exact name first, then the same name without words like "Townhomes", then a shortened name close to the pin.
// A listing whose subdivision is another community's exact name never counts here.
// Brokerages that list for one builder, so two builders sharing a subdivision don't show each other's homes.
var OFFICE = { "daynae gaudio": "D.R. Horton", "homesmart connect llc": "Lennar", "little realty": "M/I Homes", "twin vines real estate svcs": "Pulte Homes", "home sell flat llc": "Ryan Homes" };
function otherBuilder(c, x) { var b = OFFICE[String(x.listOfficeName || "").toLowerCase().trim()]; return !!b && b !== (c.builder === "Del Webb" ? "Pulte Homes" : c.builder); }
// "th" = attached homes only, "sf" = detached only, "" = the community sells both (or we don't know), so show everything.
function homeStyle(c) {
  var sf = c.types.indexOf("sf") >= 0 || c.types.indexOf("custom") >= 0, th = c.types.indexOf("th") >= 0;
  return sf === th ? "" : sf ? "sf" : "th";
}
function matchHomes(c, items, all) {
  var cf = full(c.name), cc = core(c.name), others = {};
  all.forEach(function (o) { if (o.id !== c.id && full(o.name) !== cf) others[full(o.name)] = 1; });
  var t = [[], [], []];
  items.forEach(function (x) {
    if (!x.subdivisionName || x.newConstructionYn === false || x.latitude == null || otherBuilder(c, x)) return;
    var xf = full(x.subdivisionName), xc = core(x.subdivisionName), km = kmApart(c, x);
    if (xf === cf) { t[0].push(x); return; }
    if (!xc.length || !cc.length) return;
    if (xc.join(" ") === cc.join(" ")) { if (!others[xf] || sameProject(c, xf, all)) t[1].push(x); return; }
    if (others[xf] || km > 2.5) return;
    var a = xc.length < cc.length ? xc : cc, b = a === xc ? cc : xc;
    if (a.every(function (w) { return b.indexOf(w) >= 0; })) t[2].push(x);
  });
  var hit = t[0].length ? t[0] : t[1].length ? t[1] : t[2];
  var style = homeStyle(c);
  if (style) hit = hit.filter(function (x) { return (x.lpPropertyType === "HOUSE") === (style === "sf"); });
  if (style === "th") {
    // Ranch townhomes and duplexes have their own MLS subtypes; split them when a community comes in both kinds.
    var ranch = c.types.indexOf("ranch") >= 0, key = core(c.name).join(" ");
    var sibling = all.some(function (o) { return o.id !== c.id && o.builder === c.builder && homeStyle(o) === "th" && core(o.name).join(" ") === key && (o.types.indexOf("ranch") >= 0) !== ranch; });
    if (sibling) hit = hit.filter(function (x) { return /ranch|duplex/i.test([].concat(x.propertySubType || []).join(" ")) === ranch; });
  }
  return hit;
}
// "Sonoma Trails Townhomes" may use listings filed under "Sonoma Trails" only when no other builder owns that name.
function sameProject(c, xf, all) { return all.every(function (o) { return full(o.name) !== xf || o.builder === c.builder; }); }
var homesP = {};
function homesFor(c, all) {
  if (!homesP[c.id]) {
    var k = 5, f = { lpLocation: { boundingBox: { topLeftLat: c.lat + k / 111, topLeftLon: c.lng - k / 83, bottomRightLat: c.lat - k / 111, bottomRightLon: c.lng + k / 83 } }, feedIds: ["mlsgrid_mred"], lpSaleLease: "SALE", lpListingStatus: ["ACTIVE", "COMING_SOON"], lpYearBuilt: { gte: new Date().getFullYear() - 1 } };
    homesP[c.id] = fetch(SEARCH_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ query: HOMES_Q, variables: { filter: f, p: { page: 1, limit: 200 }, s: [{ field: "listPrice", order: "ASC" }], o: { collapseBy: "UNIQUE_ADDRESS" } } }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { if (!j.data || !j.data.mlsListings) throw new Error("search"); return matchHomes(c, j.data.mlsListings.items, all); });
    homesP[c.id].catch(function () { delete homesP[c.id]; });
  }
  return homesP[c.id];
}
function searchLink(c, homes) {
  var subs = [], k = 6, n = c.lat + k / 111, s = c.lat - k / 111, e = c.lng + k / 83, w = c.lng - k / 83;
  homes.forEach(function (x) { if (subs.indexOf(x.subdivisionName) < 0) subs.push(x.subdivisionName); });
  return "/home-search/listings?center=" + encodeURIComponent(JSON.stringify({ lat: c.lat, lng: c.lng })) + "&boundary=" + encodeURIComponent(JSON.stringify([[[n, w], [n, e], [s, e], [s, w], [n, w]]])) + "&dynamicFilters=" + encodeURIComponent(JSON.stringify({ subdivisionName: { value: subs, matchAll: false } })) +
    (homeStyle(c) ? "&propertyType=" + encodeURIComponent(JSON.stringify(homeStyle(c) === "sf" ? ["HOUSE"] : ["TOWNHOUSE", "CONDO", "MULTI_FAMILY"])) : "");
}
function homesHtml(c, homes) {
  if (!homes.length) return c.soon ? "" : '<div class=hs><p class=hn>No ' + ({ sf: "single-family homes", th: "townhomes" }[homeStyle(c)] || "homes") + ' from this community are on the MLS right now. Ask us what the builder has available.</p></div>';
  var place = homes.every(function (x) { return x.subdivisionName === homes[0].subdivisionName; }) ? homes[0].subdivisionName : c.name;
  return '<div class=hs><div class=hh><span class="k gold">' + ({ sf: "Single-family homes for sale", th: "Townhomes for sale" }[homeStyle(c)] || "For sale here now") + '</span><span class=hc>' + homes.length + (homes.length === 1 ? " home" : " homes") + '</span></div>' +
    homes.slice(0, 3).map(function (x) {
      var ph = x.lpPrimaryPhoto && (x.lpPrimaryPhoto.smallUrl || x.lpPrimaryPhoto.photoUrl), bits = [];
      if (x.bedroomsTotal) bits.push(x.bedroomsTotal + " bd"); if (x.lpTotalDecimalBath) bits.push(x.lpTotalDecimalBath + " ba"); if (x.lpSqft) bits.push(Number(x.lpSqft).toLocaleString("en-US") + " sqft");
      return '<a class=hm target=_blank rel=noopener href="/home-search/listings/' + esc(encodeURIComponent(x.lpListingSlug)) + '"><span class=hp>' + (ph ? '<img loading=lazy alt="" src="' + esc(ph) + '">' : "") + '</span><span class=hd><b>$' + Number(x.listPrice).toLocaleString("en-US") + '</b><span>' + esc(bits.join(" \u00b7 ")) + '</span><span>' + esc(x.lpShowAddress === false ? x.city : x.lpDisplayAddress) + '</span><small><img class=br alt="Broker Reciprocity" src="https://res.cloudinary.com/luxuryp/images/f_auto,q_auto/naxb72lsnxoqc6sje06l/broker-reciprocity2"></small></span></a>';
    }).join("") +
    '<a class="link ha" target=_blank rel=noopener href="' + esc(searchLink(c, homes)) + '">See all ' + ({ sf: "single-family homes", th: "townhomes" }[homeStyle(c)] || "homes") + ' in ' + esc(place) + ' \u2192</a></div>';
}

// ---------- community map ----------
function mapWidget(root, host, d) {
  var s = { region: "all", type: "all", price: "any", builder: "all", soon: true, view: "map", sel: host.getAttribute("data-select") || null };
  var body = root.querySelector(".body");
  var pillRow = function (key, label, opts) {
    return '<div class=frow><span class=k>' + label + '</span><div class=pills>' + opts.map(function (o) { return '<button type=button class=pill data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (s[key] === o[0]) + '">' + esc(o[1]) + '</button>'; }).join("") + (key === "price" ? '<button type=button class=pill data-k=soon aria-pressed="' + s.soon + '" style="margin-left:8px">+ Coming soon</button>' : "") + '</div></div>';
  };
  // Phones get dropdowns instead of rows of pills; CSS shows one set or the other.
  var pick = function (key, label, opts) {
    return '<label class="fs' + (s[key] !== opts[0][0] ? " set" : "") + '">' + label + '<select data-f="' + key + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (s[key] === o[0] ? " selected" : "") + '>' + esc(o[1]) + '</option>'; }).join("") + '</select></label>';
  };
  var F = [
    ["builder", "Builder", [["all", "All builders"]].concat(d.builders.map(function (b) { return [b.name, b.name]; }))],
    ["region", "Region", [["all", "All regions"], ["west", "Western"], ["sw", "Southwest"], ["fox", "Fox Valley"], ["nw", "Northwest"], ["north", "North & North Shore"], ["south", "South"]]],
    ["type", "Home style", [["all", "Any style"], ["sf", "Single-family"], ["th", "Townhomes"], ["ranch", "Ranch & villas"], ["a55", "55+"], ["custom", "Custom build"]]],
    ["price", "Starting", [["any", "Any price"], ["u450", "Under $450K"], ["m", "$450K\u2013$650K"], ["o650", "$650K+"]]]
  ];
  function reset() { s.builder = s.region = s.type = "all"; s.price = "any"; s.soon = true; s.sel = null; }
  function priceOk(p) { return s.price === "any" || (p > 0 && ((s.price === "u450" && p < 450000) || (s.price === "m" && p >= 450000 && p < 650000) || (s.price === "o650" && p >= 650000))); }
  function shown() {
    return d.list.filter(function (c) { return (s.region === "all" || c.region === s.region) && (s.type === "all" || c.types.indexOf(s.type) >= 0) && priceOk(c.price || 0) && (s.builder === "all" || c.builder === s.builder) && (s.soon || !c.soon); });
  }
  function render(keepScroll) {
    var items = shown(), sel = items.filter(function (c) { return c.id === s.sel; })[0] || null;
    var pins = items.map(function (c) {
      return '<button type=button class="pin' + (c.soon ? " soon" : "") + (c.id === s.sel ? " on" : "") + (c.py < 6 ? " low" : "") + '" data-id="' + c.id + '" style="left:calc(' + c.px.toFixed(2) + '% + ' + c.dx + 'px);top:calc(' + c.py.toFixed(2) + '% + ' + c.dy + 'px)" aria-label="' + esc(c.name + ", " + c.town + ", " + c.builder + (c.soon ? ", coming soon" : ", from " + c.priceLabel)) + '" aria-pressed="' + (c.id === s.sel) + '"><span class=dot></span><span class=tip>' + esc(c.name) + '</span></button>';
    }).join("");
    var rows = items.slice().sort(function (a, b) { return (a.soon - b.soon) || a.region.localeCompare(b.region) || a.town.localeCompare(b.town) || a.name.localeCompare(b.name); }).map(function (c) {
      return '<button type=button class=row data-id="' + c.id + '" aria-pressed="' + (c.id === s.sel) + '"><span style="min-width:0"><b>' + esc(c.name) + '</b><small>' + esc(c.town + " \u00b7 " + c.builder) + '</small></span><i>' + esc(c.soon ? "Coming soon" : c.priceLabel) + '</i></button>';
    }).join("");
    var detail = sel ? (
      '<article class=card><div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="k gold">' + esc(sel.builder) + '</span><span style="display:flex;align-items:center;gap:8px"><span class="badge' + (sel.soon ? " soon" : sel.status === "now_selling" ? " now" : "") + '">' + esc(sel.statusLabel) + '</span><button type=button class=x data-act=close aria-label="Close details">\u2715</button></span></div>' +
      '<h3>' + esc(sel.name) + '</h3><div style="font-size:14px;color:#5B6670">' + esc(sel.town + " \u00b7 " + (R[sel.region] || "")) + '</div>' +
      '<div class=price><span class=k>' + (sel.soon && !sel.price ? "EXPECTED" : "FROM") + '</span><b>' + esc(sel.priceLabel) + '</b></div>' +
      '<div class=chips>' + sel.types.map(function (t) { return "<span>" + esc(T[t] || t) + "</span>"; }).join("") + '</div>' +
      (sel.models ? '<div style="font-size:14px;color:#33414C"><b style="font-weight:600">Models:</b> ' + esc(sel.models) + '</div>' : "") +
      '<p>' + esc(sel.note) + '</p>' +
      '<div data-homes="' + sel.id + '"><div class=hs><p class=hn>Checking for homes for sale\u2026</p></div></div>' +
      '<div class=ctas>' + (sel.soon ? '<button type=button class=btn data-act=info>GET ON THE INTEREST LIST</button>' + (sel.builder === "Builder TBA" ? "" : '<button type=button class=link data-act=tour>Plan a visit</button>') : '<button type=button class=btn data-act=tour>VISIT THIS MODEL</button><button type=button class=link data-act=info>Get incentives &amp; lot map</button>') + (sel.page ? '<a class=link href="' + esc(sel.page) + '">See models &amp; pricing</a>' : "") + '</div></article>'
    ) : '<div class=hint><b>Tap any pin to see the details</b><p>Or pick a community from the list. Every pin is a community we can tour with you.</p></div>';
    var sc = body.querySelector(".scroll"), keep = sc && keepScroll ? sc.scrollTop : 0;
    body.innerHTML =
      '<div class=top>Showing ' + items.length + ' of ' + d.list.length + '</div>' +
      '<div class=filters>' +
      F.map(function (f) { return pillRow(f[0], f[1], f[2]); }).join("") +
      '</div>' +
      '<div class=mf><div class=mg>' + F.map(function (f) { return pick(f[0], f[1], f[2]); }).join("") + '</div>' +
      '<div class=mr><button type=button class=sw data-k=soon role=switch aria-checked="' + s.soon + '"><i></i>Coming soon</button>' + (F.some(function (f) { return s[f[0]] !== f[2][0][0]; }) || !s.soon ? '<button type=button class=link data-act=reset>Reset</button>' : "") + '</div>' +
      '<div class=mr><span class=mc><b>' + items.length + '</b> ' + (items.length === 1 ? "community" : "communities") + '</span><span class=seg><button type=button data-view=map aria-pressed="' + (s.view === "map") + '">Map</button><button type=button data-view=list aria-pressed="' + (s.view === "list") + '">List</button></span></div></div>' +
      '<div class="wrap v-' + s.view + '"><div class=mapcol><div class=map>' + BASEMAP + pins +
      '<div class=legend><span><i class=lg></i>Now selling</span><span><i class="lg o"></i>Coming soon</span><span style="color:#5B6670">A few pins show the town, not the exact site</span></div></div></div>' +
      '<aside>' + (sel ? '<div class=scrim data-act=close></div>' : "") + detail + '<div class=list><div class=scroll>' + (rows || '<div class=none>Nothing matches that mix yet. Join the watchlist below and we\'ll tell you when something does.</div>') + '</div><div class="fade' + (items.length < 8 ? " hide" : "") + '">SCROLL FOR MORE \u2193</div></div></aside></div>' +
      '<p class=fine>Community details come straight from each builder\'s website and are checked every week (last checked ' + esc(fmtDate(d.updated)) + '). Prices are starting prices before lot premiums and options, and incentives change often, so ask us for today\'s numbers. Map: U.S. Census Bureau county outlines, Natural Earth highways.</p>' +
      '<p class=fine>Homes for sale: the data relating to real estate for sale on this website comes in part from the Broker Reciprocity\u2120 Program of Midwest Real Estate Data LLC (MRED). Listings held by brokerage firms other than Chris Grano Home Specialists are marked with the Broker Reciprocity\u2120 logo, and detailed information about them includes the name of the listing brokers. Based on information submitted to MRED as of ' + esc(new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })) + '. All data is obtained from various sources and has not been, and will not be, verified by broker or MRED. All information should be independently reviewed and verified for accuracy. Properties may or may not be listed by the office/agent presenting the information. IDX information is provided exclusively for consumers\u2019 personal, non-commercial use and may not be used for any purpose other than to identify prospective properties consumers may be interested in purchasing. Data is deemed reliable but is not guaranteed by MRED.</p>';
    if (keep) body.querySelector(".scroll").scrollTop = keep;
    if (sel) fillHomes(sel);
  }
  function fillHomes(c) {
    var put = function (h) { var el = body.querySelector('[data-homes="' + c.id + '"]'); if (el) el.innerHTML = h; };
    homesFor(c, d.list).then(function (homes) { put(homesHtml(c, homes)); }, function () { put(""); });
  }
  body.addEventListener("click", function (e) {
    var b = e.target.closest("button,a,.scrim"); if (!b) return;
    if (b.dataset.view) { s.view = b.dataset.view; render(); return; }
    if (b.dataset.k) { if (b.dataset.k === "soon") s.soon = !s.soon; else s[b.dataset.k] = b.dataset.v; render(); return; }
    if (b.dataset.id) { s.sel = s.sel === b.dataset.id ? null : b.dataset.id; render(true); return; }
    var act = b.dataset.act, c = d.list.filter(function (x) { return x.id === s.sel; })[0];
    if (act === "close") { s.sel = null; render(true); }
    else if (act === "reset") { reset(); render(); }
    else if (act === "info" && c) openForm(root, host, { intent: c.soon ? "interest-list" : "incentives", community: c.name, builder: c.builder, town: c.town, kicker: c.builder + " \u00b7 " + c.town, title: c.soon ? "Get on the " + c.name + " interest list" : "Incentives & lot map for " + c.name, text: c.soon ? "We'll tell you when pricing and lots are released, before the model opens." : "We'll send today's pricing, incentives and the available lots, plus what we'd negotiate.", button: "SEND IT TO ME" });
    else if (act === "tour" && c) openVisit(root, host, d, c);
  });
  body.addEventListener("change", function (e) { var k = e.target.dataset.f; if (!k) return; s[k] = e.target.value; render(); var el = body.querySelector('[data-f="' + k + '"]'); if (el) el.focus({ preventScroll: true }); });
  window.addEventListener("nc:builder", function (e) { reset(); s.builder = e.detail; render(); host.scrollIntoView({ behavior: "smooth", block: "start" }); });
  render();
}
function fmtDate(iso) { var m = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], p = (iso || "").split("-"); return p.length === 3 ? m[+p[1] - 1] + " " + (+p[2]) + ", " + p[0] : iso; }

// ---------- coming soon ----------
function comingWidget(root, host, d) {
  var list = d.list.filter(function (c) { return c.soon; }).sort(function (a, b) { return a.region.localeCompare(b.region) || a.town.localeCompare(b.town); });
  var items = list.map(function (c) {
    var st = c.status === "pre_sales" ? "PRE-SALES" : c.builder === "Builder TBA" ? "APPROVED" : "COMING SOON";
    var note = c.builder === "Builder TBA" ? c.note : /^pricing\b|tb[ad]/i.test(c.priceLabel) ? "Pricing not yet released." : c.priceLabel.charAt(0) === "$" ? "Expected from " + c.priceLabel + "." : "Expected from the " + c.priceLabel.toLowerCase() + ".";
    return '<div class=ci><div><span class=st>' + st + '</span></div><div><b>' + esc(c.name) + '</b><small>' + esc(c.town + " \u00b7 " + c.builder) + '<br>' + esc(note) + '</small></div></div>';
  }).join("");
  var ep = endpointFor(host);
  root.querySelector(".body").innerHTML = '<section class=cs><div class=l><div class=k>COMING SOON</div><h2>Get in before the model opens</h2><p class=sub>Early buyers usually get the best lot choice, and sometimes pre-construction pricing. These are the ' + list.length + ' communities we\'re watching.</p><div class=cl>' + items + '</div></div>' +
    '<form class=wl novalidate><div class=t>Join the New Construction Watchlist</div><p>First word on new communities, price releases and builder incentives in the towns you pick. About twice a month.</p>' +
    (ep ? '<input name=website tabindex=-1 autocomplete=off aria-hidden=true style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">' + '<label>Name<input name=name autocomplete=name></label><label>Email<input name=email type=email autocomplete=email></label><label>Phone<input name=phone type=tel autocomplete=tel></label><label>Towns you\'re considering<input name=towns placeholder="e.g. Naperville, Oswego, Plainfield"></label><label>When are you hoping to move?<select name=timeframe><option>Within 6 months</option><option>6\u201312 months</option><option>1\u20132 years</option><option>Just exploring</option></select></label><div class=msg></div><button class=go type=submit>ADD ME TO THE WATCHLIST</button><span class=small>By joining you agree that Chris Grano Home Specialists may call, text or email you about new construction. Unsubscribe anytime.</span>'
      : '<p>Call or text Chris at <a href="tel:' + TEL + '"><b>' + PHONE + '</b></a> to get on the list.</p>') + '</form></section>';
  var f = root.querySelector("form.wl");
  if (ep) f.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {}; [].forEach.call(f.elements, function (x) { if (x.name) v[x.name] = x.value.trim(); });
    var msg = f.querySelector(".msg");
    if (!v.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email || "") || (v.phone || "").replace(/\D/g, "").length < 10) { msg.innerHTML = '<div class=err>Please add your name, email and a 10-digit phone number.</div>'; return; }
    var btn = f.querySelector(".go"); btn.disabled = true; btn.textContent = "ADDING\u2026";
    post(ep, { kind: "new-construction", intent: "watchlist", name: v.name, email: v.email, phone: v.phone, towns: v.towns, timeframe: v.timeframe, website: v.website || "", page: location.href })
      .then(function (r) { if (!r.ok) throw new Error(r.status); f.innerHTML = '<div class=t>You\'re on the list.</div><p>We\'ll be in touch before the next model opens in the towns you picked.</p>'; })
      .catch(function () { btn.disabled = false; btn.textContent = "ADD ME TO THE WATCHLIST"; msg.innerHTML = '<div class=err>That didn\'t go through. Please call or text <a href="tel:' + TEL + '">' + PHONE + '</a>.</div>'; });
  });
}

// ---------- builders ----------
function buildersWidget(root, host, d) {
  var html = d.builders.map(function (b) {
    var n = d.list.filter(function (c) { return c.builder === b.name; }).length;
    return '<button type=button class=bc data-b="' + esc(b.name) + '"><b>' + esc(b.name) + '</b><span>' + esc(b.blurb) + '</span><em><span>' + n + (n === 1 ? " COMMUNITY" : " COMMUNITIES") + '</span><span>SEE ON THE MAP \u2192</span></em></button>';
  }).join("");
  var body = root.querySelector(".body");
  body.innerHTML = '<div class=bg>' + html + '</div>';
  body.addEventListener("click", function (e) { var b = e.target.closest("[data-b]"); if (b) window.dispatchEvent(new CustomEvent("nc:builder", { detail: b.getAttribute("data-b") })); });
}

// ---------- section menu + "plan a visit" links in the page itself ----------
function siteHeader() { var e = document.querySelector(".header__container"); while (e && getComputedStyle(e).position !== "fixed") e = e.parentElement; return e; }
function sectionMenu() {
  var nav = document.querySelector(".ncp .snav"); if (!nav || nav.classList.contains("js") || !nav.querySelector(".links")) return;
  var page = nav.closest(".ncp"), box = nav.querySelector(".links"), links = [].slice.call(box.querySelectorAll("a")), tog = document.createElement("button"), head = null, tick = 0;
  tog.type = "button"; tog.className = "tog"; tog.setAttribute("aria-expanded", "false"); tog.textContent = "On this page";
  box.parentNode.insertBefore(tog, box); nav.classList.add("js");
  function open(on) { nav.classList.toggle("open", on); tog.setAttribute("aria-expanded", String(on)); }
  tog.addEventListener("click", function () { open(!nav.classList.contains("open")); });
  box.addEventListener("click", function (e) { if (e.target.closest("a")) open(false); });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) open(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
  function sync() {
    tick = 0; if (!nav.isConnected) return;
    if (!head || !head.isConnected) head = siteHeader();
    var top = head ? Math.max(0, Math.round(head.getBoundingClientRect().bottom)) : 0;
    if (page.style.getPropertyValue("--nc-top") !== top + "px") page.style.setProperty("--nc-top", top + "px");
    var line = top + nav.offsetHeight + 40, cur = null;
    links.forEach(function (a) { var s = document.getElementById(a.getAttribute("href").split("#")[1]); if (s && s.getBoundingClientRect().top <= line) cur = a; });
    links.forEach(function (a) { a.classList.toggle("on", a === cur); });
    var label = cur ? cur.textContent : "On this page"; if (tog.textContent !== label) tog.textContent = label;
  }
  function ask() { if (!tick) tick = requestAnimationFrame(sync); }
  window.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", ask); sync(); setTimeout(sync, 1200);
}
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest('a[href$="#plan-visit"]'), host = document.querySelector('[data-nc="map"]');
  if (!a || !host || !host.shadowRoot) return;
  e.preventDefault(); e.stopPropagation();
  load().then(function (d) { openVisit(host.shadowRoot, host, d, null); });
}, true);

function counts(d) {
  var v = { communities: d.list.length, builders: d.builders.length, soon: d.list.filter(function (c) { return c.soon; }).length };
  document.querySelectorAll("[data-nc-count]").forEach(function (el) { var k = el.getAttribute("data-nc-count"); if (v[k] != null) el.textContent = v[k]; });
}
function init() {
  var els = document.querySelectorAll("[data-nc]:not([data-nc-ready])");
  if (!els.length && !document.querySelector("[data-nc-count]")) return;
  addFonts(); sectionMenu();
  els.forEach(function (el) { el.setAttribute("data-nc-ready", "1"); shadow(el); var ep = endpointFor(el); if (ep) wake(ep); });
  load().then(function (d) {
    counts(d);
    els.forEach(function (el) {
      var m = el.getAttribute("data-nc"), root = el.shadowRoot;
      try { (m === "map" ? mapWidget : m === "coming" ? comingWidget : m === "builders" ? buildersWidget : function () { })(root, el, d); }
      catch (err) { console.error("new-construction widget", m, err); }
    });
  }).catch(function (err) {
    console.error("new-construction data", err);
    els.forEach(function (el) { el.shadowRoot.querySelector(".body").innerHTML = '<p style="font-size:15px">The community map is taking a moment. Call or text Chris at <a href="tel:' + TEL + '">' + PHONE + '</a> for the latest list.</p>'; });
  });
}
window.NC_INIT = init;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
setTimeout(init, 1500);

})();
