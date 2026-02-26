import { useState, useEffect, useCallback, useRef } from "react";
import { articlesAPI, commandesAPI, uploadAPI } from "./lib/api.js";

const LOGO_B64 = "data:image/png;base64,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";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600;700&family=Dancing+Script:wght@600;700&display=swap');
`;

const css = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
 --or:#8B6914;
 --or2:#C9A84C;
 --or3:#F0D060;
 --noir:#0A0A0A;
 --noir2:#1A1A1A;
 --blanc:#FFFFFF;
 --creme:#FAFAF5;
 --gris:#F5F2EA;
 --texte:#2A2A2A;
 --shadow:rgba(10,10,10,0.12);
 --or-shadow:rgba(139,105,20,0.25);
}
body{font-family:'DM Sans',sans-serif;background:var(--creme);color:var(--texte);overflow-x:hidden;}
::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:var(--creme);}
::-webkit-scrollbar-thumb{background:var(--or2);border-radius:3px;}

@keyframes fadeUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-9px);}}
@keyframes shimmer{0%{background-position:-200% center;}100%{background-position:200% center;}}
@keyframes modalIn{from{opacity:0;transform:scale(.93) translateY(24px);}to{opacity:1;transform:scale(1) translateY(0);}}
@keyframes pulse{0%,100%{transform:scale(1);}50%{transform:scale(1.07);}}
@keyframes spin{to{transform:rotate(360deg);}}
@keyframes borderGlow{0%,100%{box-shadow:0 0 8px rgba(201,168,76,.4);}50%{box-shadow:0 0 22px rgba(201,168,76,.8);}}

/* NAVBAR */
.nav{
 position:sticky;top:0;z-index:300;
 background:var(--noir);
 display:flex;align-items:center;justify-content:space-between;
 padding:0 2.5rem;height:88px;
 border-bottom:2px solid var(--or);
 box-shadow:0 4px 24px rgba(0,0,0,.4);
}
.nav-left{display:flex;align-items:center;gap:.9rem;}
.nav-logo{
 height:72px;width:72px;border-radius:50%;object-fit:cover;
 border:2.5px solid var(--or2);
 animation:float 5s ease-in-out infinite;
 box-shadow:0 0 20px var(--or-shadow);
 cursor:pointer;
}
.nav-brand{display:flex;flex-direction:column;}
.nav-brand-name{
 font-family:'Cormorant Garamond',serif;
 font-size:1.3rem;font-weight:700;
 color:#F2DEBA;letter-spacing:.5px;line-height:1.1;
}
.nav-brand-name em{color:#E8CFA0;font-style:normal;font-weight:400;}
.nav-brand-slogan{
 font-family:'Dancing Script',cursive;
 font-size:1rem;color:rgba(255,255,255,.35);
 letter-spacing:.3px;margin-top:.05rem;
}
.nav-right{display:flex;align-items:center;gap:.8rem;}
.nav-link{
 background:none;border:none;color:rgba(255,255,255,.6);
 font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:500;
 cursor:pointer;padding:.4rem .9rem;border-radius:6px;
 transition:all .2s;letter-spacing:.3px;text-transform:uppercase;
}
.nav-link:hover{color:var(--blanc);background:rgba(255,255,255,.07);}
.nav-btn{
 background:linear-gradient(135deg,var(--or) 0%,var(--or2) 100%);
 color:var(--noir)!important;
 padding:.45rem 1.2rem;border-radius:20px;
 font-weight:700!important;font-size:.8rem!important;
 border:none;cursor:pointer;font-family:'DM Sans',sans-serif;
 transition:all .2s;letter-spacing:.3px;
 box-shadow:0 2px 14px var(--or-shadow);
}
.nav-btn:hover{transform:translateY(-1px);box-shadow:0 4px 20px var(--or-shadow);}

/* HERO */
.hero{
 background:var(--noir);
 min-height:92vh;
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 text-align:center;padding:5rem 2rem 4rem;
 position:relative;overflow:hidden;
}
.hero-bg-pattern{
 position:absolute;inset:0;pointer-events:none;
 background-image:
 repeating-linear-gradient(45deg,rgba(201,168,76,.03) 0px,rgba(201,168,76,.03) 1px,transparent 1px,transparent 55px),
 repeating-linear-gradient(-45deg,rgba(201,168,76,.03) 0px,rgba(201,168,76,.03) 1px,transparent 1px,transparent 55px);
}
.hero-orb{
 position:absolute;width:600px;height:600px;border-radius:50%;
 background:radial-gradient(circle,rgba(201,168,76,.06) 0%,transparent 70%);
 top:50%;left:50%;transform:translate(-50%,-50%);
 pointer-events:none;
 animation:pulse 6s ease-in-out infinite;
}
.hero-logo{
 width:175px;height:175px;border-radius:50%;object-fit:cover;
 border:4px solid var(--or2);
 box-shadow:0 0 60px var(--or-shadow),0 12px 44px rgba(0,0,0,.6);
 margin-bottom:2.2rem;
 animation:fadeUp .7s .1s both, float 5s 1s ease-in-out infinite, borderGlow 3s ease-in-out infinite;
 position:relative;z-index:1;
}
.hero-badge{
 display:inline-block;margin-bottom:1rem;z-index:1;position:relative;
 border:1px solid rgba(201,168,76,.4);color:var(--or2);
 padding:.32rem 1.3rem;border-radius:20px;
 font-size:.7rem;letter-spacing:3px;text-transform:uppercase;
 font-family:'DM Sans',sans-serif;font-weight:500;
 animation:fadeUp .7s .2s both;
}
.hero h1{
 font-family:'Cormorant Garamond',serif;
 font-size:clamp(2.6rem,7vw,5.5rem);
 color:var(--or2);line-height:1.08;margin-bottom:.8rem;
 animation:fadeUp .7s .3s both;
 position:relative;z-index:1;
}
.hero h1 em{
 color:transparent;font-style:italic;
 background:linear-gradient(135deg,var(--or) 0%,var(--or3) 50%,var(--or2) 100%);
 -webkit-background-clip:text;background-clip:text;
 background-size:200% auto;
 animation:shimmer 4s linear infinite;
}
.hero-slogan{
 font-family:'Dancing Script',cursive;
 font-size:2.4rem;color:rgba(255,255,255,.85);
 margin-bottom:1.5rem;
 animation:fadeUp .7s .4s both;position:relative;z-index:1;
 letter-spacing:.5px;
}
.hero p{
 font-size:1rem;color:rgba(255,255,255,.55);
 max-width:520px;margin:0 auto 2.5rem;line-height:1.8;
 animation:fadeUp .7s .5s both;position:relative;z-index:1;
}
.hero-cta{
 display:flex;gap:1rem;align-items:center;justify-content:center;flex-wrap:wrap;
 animation:fadeUp .7s .6s both;position:relative;z-index:1;
}
.btn-hero-primary{
 background:linear-gradient(135deg,var(--or) 0%,var(--or2) 100%);
 color:var(--noir);border:none;
 padding:.85rem 2.2rem;border-radius:30px;
 font-family:'DM Sans',sans-serif;font-size:.95rem;font-weight:700;
 cursor:pointer;transition:all .25s;letter-spacing:.5px;
 box-shadow:0 4px 20px var(--or-shadow);
}
.btn-hero-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px var(--or-shadow);}
.btn-hero-secondary{
 background:rgba(255,255,255,.07);color:rgba(255,255,255,.8);
 border:1px solid rgba(255,255,255,.15);
 padding:.85rem 2.2rem;border-radius:30px;
 font-family:'DM Sans',sans-serif;font-size:.95rem;font-weight:500;
 cursor:pointer;transition:all .25s;
}
.btn-hero-secondary:hover{background:rgba(255,255,255,.12);}
.hero-stats{
 display:flex;gap:3rem;margin-top:3rem;padding-top:2rem;
 border-top:1px solid rgba(255,255,255,.08);
 animation:fadeUp .7s .7s both;position:relative;z-index:1;
}
.hero-stat-val{font-family:'Cormorant Garamond',serif;font-size:2rem;font-weight:700;color:var(--or2);}
.hero-stat-label{font-size:.75rem;color:rgba(255,255,255,.4);text-transform:uppercase;letter-spacing:1px;margin-top:.1rem;}

/* FILTRES */
.filters-bar{
 background:var(--blanc);
 border-bottom:1px solid rgba(139,105,20,.15);
 padding:1rem 2.5rem;
 display:flex;align-items:center;gap:.7rem;
 flex-wrap:nowrap;
 overflow-x:auto;
 -webkit-overflow-scrolling:touch;
 scrollbar-width:none;
 position:sticky;top:88px;z-index:100;
 box-shadow:0 4px 16px var(--shadow);
}
.filters-bar::-webkit-scrollbar{display:none;}
.filter-chip{
 padding:.42rem 1.15rem;border:1.5px solid #DDD;
 background:transparent;border-radius:30px;
 font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:600;
 cursor:pointer;transition:all .2s;color:#666;
 text-transform:uppercase;letter-spacing:.4px;
}
.filter-chip:hover{border-color:var(--or);color:var(--or);}
.filter-chip.active{background:var(--noir);border-color:var(--noir);color:var(--blanc);}
.search-input{
 margin-left:auto;padding:.5rem 1.1rem;
 border:1.5px solid #DDD;border-radius:30px;
 font-family:'DM Sans',sans-serif;font-size:.88rem;
 outline:none;width:230px;transition:border-color .2s;
}
.search-input:focus{border-color:var(--or2);}

/* SECTION BOUTIQUE */
.shop-section{padding:4rem 2.5rem;max-width:1400px;margin:0 auto;}
.section-head{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:2.5rem;flex-wrap:wrap;gap:1rem;}
.section-title{
 font-family:'Cormorant Garamond',serif;
 font-size:2.4rem;font-weight:700;color:var(--noir);line-height:1;
}
.section-title span{color:var(--or);}
.section-sub{font-size:.88rem;color:#888;margin-top:.3rem;}
.count-badge{
 background:var(--gris);border:1px solid rgba(139,105,20,.2);
 padding:.35rem .9rem;border-radius:20px;
 font-size:.78rem;font-weight:600;color:var(--or);
}
.products-grid{
 display:grid;
 grid-template-columns:repeat(auto-fill,minmax(290px,1fr));
 gap:2rem;
}

/* CARD PRODUIT */
.product-card{
 background:var(--blanc);border-radius:20px;overflow:hidden;
 cursor:pointer;
 box-shadow:0 2px 20px var(--shadow);
 transition:transform .35s,box-shadow .35s;
 position:relative;animation:fadeUp .5s ease both;
 border:1px solid rgba(0,0,0,.04);
}
.product-card:hover{transform:translateY(-10px);box-shadow:0 20px 50px rgba(0,0,0,.14);}
@media(max-width:680px){
 .product-card{border-radius:14px;}
 .product-card:hover{transform:translateY(-4px);}
 .badge{font-size:.62rem;padding:.16rem .6rem;}
}
.product-card::after{
 content:'';position:absolute;inset:0;border-radius:20px;
 background:linear-gradient(135deg,transparent 0%,rgba(201,168,76,.06) 100%);
 opacity:0;transition:opacity .3s;pointer-events:none;
}
.product-card:hover::after{opacity:1;}
.badge-wrap{position:absolute;top:.6rem;left:.6rem;z-index:3;display:flex;gap:.3rem;flex-wrap:wrap;}
.badge{
 padding:.22rem .8rem;border-radius:20px;
 font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.4px;
 display:inline-block;
}
.badge-or{background:linear-gradient(135deg,var(--or),var(--or2));color:var(--blanc);}
.badge-new{background:#0A0A0A;color:var(--or2);}
.badge-promo{background:#DC2626;color:var(--blanc);}
.card-img-wrap{
 height:300px;width:100%;overflow:hidden;position:relative;
}
@media(max-width:680px){.card-img-wrap{height:170px;}}
@media(max-width:680px){
 .card-img-wrap{height:160px;}
}
.card-img-real{
 width:100%;height:100%;object-fit:cover;
 transition:transform .5s;
}
.product-card:hover .card-img-real{transform:scale(1.07);}
.card-img-emoji{
 height:100%;display:flex;align-items:center;justify-content:center;
 font-size:6rem;transition:transform .5s;
}
.product-card:hover .card-img-emoji{transform:scale(1.07);}
.card-img-overlay{
 position:absolute;inset:0;
 background:linear-gradient(to bottom,transparent 55%,rgba(10,10,10,.08) 100%);
}
.card-body{padding:1.3rem 1.4rem 1.5rem;}
.card-cat{
 font-size:.68rem;letter-spacing:2px;text-transform:uppercase;
 color:var(--or);font-weight:700;margin-bottom:.35rem;
 font-family:'DM Sans',sans-serif;
}
.card-name{
 font-family:'Cormorant Garamond',serif;
 font-size:1.28rem;font-weight:700;margin-bottom:.35rem;line-height:1.25;color:var(--noir);
}
.card-desc{font-size:.82rem;color:#777;margin-bottom:.9rem;line-height:1.65;}
.card-tags{display:flex;gap:.4rem;flex-wrap:wrap;margin-bottom:1.1rem;}
.tag{
 background:var(--gris);border:1px solid rgba(139,105,20,.15);
 padding:.18rem .65rem;border-radius:8px;
 font-size:.72rem;color:var(--or);font-weight:600;font-family:'DM Sans',sans-serif;
}
.card-footer{display:flex;align-items:center;justify-content:space-between;}
.card-price{
 font-family:'Cormorant Garamond',serif;
 font-size:1.45rem;font-weight:700;color:var(--noir);
}
.card-price small{font-size:.75rem;color:#888;font-family:'DM Sans',sans-serif;font-weight:400;}
.btn-order{
 background:var(--noir);color:var(--blanc);border:none;
 padding:.65rem 1.4rem;border-radius:25px;
 font-family:'DM Sans',sans-serif;font-size:.82rem;font-weight:700;
 cursor:pointer;transition:all .25s;letter-spacing:.3px;
 position:relative;overflow:hidden;
}
@media(max-width:680px){
 .card-body{padding:.85rem .9rem 1rem;}
 .card-cat{font-size:.6rem;letter-spacing:1px;margin-bottom:.2rem;}
 .card-name{font-size:1rem;margin-bottom:.2rem;line-height:1.2;}
 .card-desc{display:none;}
 .card-tags{gap:.3rem;margin-bottom:.7rem;}
 .tag{font-size:.65rem;padding:.14rem .45rem;}
 .card-footer{flex-direction:column;align-items:flex-start;gap:.6rem;}
 .card-price{font-size:1.1rem;}
 .card-price small{display:none;}
 .btn-order{width:100%;text-align:center;padding:.55rem .8rem;font-size:.78rem;border-radius:10px;}
}
.btn-order::before{
 content:'';position:absolute;inset:0;
 background:linear-gradient(135deg,var(--or),var(--or2));
 opacity:0;transition:opacity .25s;
}
.btn-order:hover::before{opacity:1;}
.btn-order span{position:relative;z-index:1;}
.btn-order:hover{transform:translateY(-1px);box-shadow:0 4px 16px var(--or-shadow);}

/* SECTION INFO */
.info-section{
 background:var(--noir);padding:5rem 2.5rem;text-align:center;
 position:relative;overflow:hidden;
}
.info-section::before{
 content:'';position:absolute;inset:0;
 background:radial-gradient(ellipse at 50% 50%,rgba(201,168,76,.06) 0%,transparent 70%);
 pointer-events:none;
}
.info-grid{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:1.5rem;
  max-width:780px;
  margin:0 auto 3rem;
}
.info-card{
 padding:2.2rem 2rem;border-radius:20px;
 border:1px solid rgba(201,168,76,.15);
 background:rgba(255,255,255,.03);
 text-align:center;
 transition:border-color .3s,background .3s,transform .3s;
 display:flex;flex-direction:column;align-items:center;justify-content:center;
 min-height:160px;
}
.info-card:hover{border-color:rgba(201,168,76,.45);background:rgba(255,255,255,.06);transform:translateY(-4px);}
.info-card-line{
  display:block;width:36px;height:2px;
  background:linear-gradient(90deg,var(--or),var(--or2));
  margin:0 auto .9rem;border-radius:2px;
}
.info-icon{font-size:1.6rem;margin-bottom:.6rem;color:var(--or2);}
.info-card h3{font-family:'Cormorant Garamond',serif;font-size:1.25rem;font-weight:700;color:var(--blanc);margin-bottom:.5rem;}
.info-card p{font-size:.85rem;color:rgba(255,255,255,.45);line-height:1.7;}
.info-contacts{margin-top:.5rem;}
.info-contacts a{display:block;color:var(--or2);font-size:.88rem;font-weight:600;margin:.25rem 0;text-decoration:none;transition:color .2s;}
.info-contacts a:hover{color:var(--or3);}
@media(max-width:520px){.info-grid{grid-template-columns:1fr;}}

/* MODAL COMMANDE */
.modal-overlay{
 position:fixed;inset:0;z-index:500;
 background:rgba(10,10,10,.75);backdrop-filter:blur(5px);
 display:flex;align-items:center;justify-content:center;
 padding:1rem;animation:fadeIn .2s;overflow-y:auto;
}
.modal{
 background:var(--blanc);border-radius:26px;
 width:100%;max-width:520px;position:relative;
 animation:modalIn .3s ease;overflow:hidden;margin:auto;
 box-shadow:0 30px 80px rgba(0,0,0,.4);
}
.modal-hdr{
 background:linear-gradient(135deg,var(--noir) 0%,#2A2A2A 100%);
 padding:1.6rem 1.8rem;
 border-bottom:2px solid var(--or);
 display:flex;align-items:center;gap:1rem;
}
.modal-hdr-img{width:56px;height:56px;border-radius:10px;object-fit:cover;border:2px solid var(--or2);}
.modal-hdr-emoji{font-size:2.8rem;}
.modal-hdr-info{flex:1;}
.modal-hdr-info h2{font-family:'Cormorant Garamond',serif;font-size:1.35rem;font-weight:700;color:var(--blanc);margin-bottom:.1rem;}
.modal-hdr-info p{font-size:.8rem;color:rgba(255,255,255,.5);}
.modal-hdr-price{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:700;color:var(--or2);white-space:nowrap;}
.modal-close{
 position:absolute;top:.9rem;right:1rem;
 background:rgba(255,255,255,.1);border:none;color:var(--blanc);
 width:32px;height:32px;border-radius:50%;font-size:1.1rem;
 cursor:pointer;display:flex;align-items:center;justify-content:center;
 transition:background .2s;
}
.modal-close:hover{background:rgba(255,255,255,.2);}
.modal-body{padding:1.8rem;}

.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;}
.form-group{margin-bottom:1.1rem;}
.form-group label{
 display:block;font-size:.76rem;font-weight:700;
 text-transform:uppercase;letter-spacing:.5px;color:#555;margin-bottom:.4rem;
}
.form-group select,
.form-group input{
 width:100%;padding:.75rem 1rem;
 border:1.5px solid #E5E5E5;border-radius:10px;
 font-family:'DM Sans',sans-serif;font-size:.92rem;
 outline:none;transition:border-color .2s;background:var(--creme);color:var(--texte);
}
.form-group select:focus,
.form-group input:focus{border-color:var(--or2);background:var(--blanc);}
.btn-submit{
 width:100%;padding:1rem;
 background:linear-gradient(135deg,var(--noir) 0%,#2A1A00 50%,var(--or) 100%);
 background-size:200% auto;
 color:var(--blanc);border:none;border-radius:12px;
 font-family:'Cormorant Garamond',serif;font-size:1.15rem;
 font-weight:700;cursor:pointer;transition:all .3s;
 letter-spacing:.5px;margin-top:.6rem;
}
.btn-submit:hover{background-position:right center;box-shadow:0 4px 20px var(--or-shadow);}
.btn-submit:disabled{opacity:.5;cursor:not-allowed;}

/* SUCCESS */
.success-wrap{text-align:center;padding:2.5rem 1.5rem;animation:fadeUp .4s;}
.success-icon{font-size:5rem;margin-bottom:1rem;animation:pulse 1s 2;}
.success-wrap h2{font-family:'Cormorant Garamond',serif;font-size:1.9rem;color:#16A34A;margin-bottom:.6rem;}
.success-wrap p{color:#666;font-size:.9rem;line-height:1.8;margin-bottom:1.5rem;}
.success-details{background:var(--gris);border-radius:12px;padding:1.1rem;text-align:left;margin-bottom:1.5rem;border-left:4px solid var(--or2);}
.success-details p{font-size:.83rem;color:#555;margin-bottom:.3rem;}
.success-details strong{color:var(--noir);}

/* EMPTY */
.empty{text-align:center;padding:5rem 2rem;color:#AAA;animation:fadeIn .4s;}
.empty-icon{font-size:4.5rem;margin-bottom:1rem;}

/* FOOTER */
footer{
 background:var(--noir2);
 border-top:2px solid var(--or);
 padding:2.5rem;
 display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1.5rem;
}
.footer-left{display:flex;align-items:center;gap:1rem;}
.footer-logo{width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--or2);}
.footer-name{font-family:'Cormorant Garamond',serif;font-size:1.15rem;color:var(--or2);font-weight:700;}
.footer-slogan{font-family:'Dancing Script',cursive;font-size:.82rem;color:rgba(255,255,255,.3);}
.footer-mid{text-align:center;}
.footer-mid p{font-size:.8rem;color:rgba(255,255,255,.3);line-height:1.8;}
.footer-mid a{color:var(--or2);text-decoration:none;}
.footer-right{text-align:right;}
.footer-right p{font-size:.78rem;color:rgba(255,255,255,.3);}

/* LOGIN */
.login-page{
 min-height:100vh;
 background:var(--noir);
 display:flex;align-items:center;justify-content:center;padding:2rem;
 position:relative;overflow:hidden;
}
.login-bg{
 position:absolute;inset:0;pointer-events:none;
 background-image:repeating-linear-gradient(0deg,rgba(201,168,76,.04) 0px,rgba(201,168,76,.04) 1px,transparent 1px,transparent 70px),
 repeating-linear-gradient(90deg,rgba(201,168,76,.04) 0px,rgba(201,168,76,.04) 1px,transparent 1px,transparent 70px);
}
.login-card{
 background:var(--blanc);border-radius:28px;padding:3rem 2.5rem;
 width:100%;max-width:420px;
 box-shadow:0 30px 80px rgba(0,0,0,.6);animation:fadeUp .5s;text-align:center;
 border-top:4px solid var(--or2);
}
.login-logo{width:100px;height:100px;border-radius:50%;object-fit:cover;margin-bottom:1rem;border:3px solid var(--or2);box-shadow:0 4px 24px var(--or-shadow);animation:float 4s ease-in-out infinite;}
.login-brand{font-family:'Cormorant Garamond',serif;font-size:1.6rem;font-weight:700;color:var(--noir);margin-bottom:.2rem;}
.login-slogan{font-family:'Dancing Script',cursive;font-size:.95rem;color:var(--or);margin-bottom:.3rem;}
.login-sub{color:#999;font-size:.78rem;margin-bottom:1.8rem;letter-spacing:1.5px;text-transform:uppercase;}
.login-err{background:#FEE2E2;color:#DC2626;border-radius:8px;padding:.65rem 1rem;font-size:.83rem;margin-bottom:1rem;animation:fadeIn .2s;}
.link-btn{background:none;border:none;color:var(--or);font-family:'DM Sans',sans-serif;font-size:.85rem;cursor:pointer;text-decoration:underline;transition:color .2s;}
.link-btn:hover{color:var(--noir);}

/* ADMIN */
.admin-layout{display:flex;min-height:100vh;background:#F2EDE3;}
.sidebar{
 width:265px;min-height:100vh;
 background:var(--noir);
 display:flex;flex-direction:column;
 position:sticky;top:0;flex-shrink:0;
 border-right:1px solid rgba(201,168,76,.15);
}
.sidebar-head{
 padding:1.5rem 1.3rem 1.1rem;
 border-bottom:1px solid rgba(201,168,76,.15);
 display:flex;align-items:center;gap:.85rem;
}
.sidebar-logo{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid var(--or2);}
.sidebar-brand{font-family:'Cormorant Garamond',serif;font-size:1.05rem;color:var(--or2);font-weight:700;line-height:1.1;}
.sidebar-brand span{color:rgba(255,255,255,.35);font-weight:400;}
.sidebar-role{font-size:.62rem;color:rgba(255,255,255,.28);text-transform:uppercase;letter-spacing:1.2px;margin-top:.1rem;font-family:'DM Sans',sans-serif;}
.sidebar-nav{padding:1.2rem .9rem;flex:1;}
.sidebar-lbl{font-size:.62rem;text-transform:uppercase;letter-spacing:2.5px;color:rgba(255,255,255,.2);padding:.5rem .7rem .3rem;margin-top:.5rem;}
.sidebar-item{
 display:flex;align-items:center;gap:.8rem;
 padding:.8rem 1rem;border-radius:10px;margin-bottom:.2rem;
 background:none;border:none;width:100%;text-align:left;
 font-family:'DM Sans',sans-serif;font-size:.88rem;font-weight:500;
 color:rgba(255,255,255,.5);cursor:pointer;transition:all .2s;
}
.sidebar-item:hover{background:rgba(255,255,255,.06);color:var(--blanc);}
.sidebar-item.active{background:rgba(201,168,76,.12);color:var(--or2);border-left:3px solid var(--or2);}
.sidebar-ico{font-size:1.05rem;}
.sidebar-badge{margin-left:auto;background:var(--or);color:var(--noir);font-size:.63rem;font-weight:800;padding:.15rem .55rem;border-radius:10px;}
.sidebar-foot{padding:1rem;border-top:1px solid rgba(201,168,76,.1);}
.logout-btn{
 width:100%;padding:.72rem;background:rgba(255,255,255,.05);
 border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.55);
 border-radius:10px;font-family:'DM Sans',sans-serif;font-size:.83rem;cursor:pointer;transition:all .2s;
}
.logout-btn:hover{background:rgba(220,38,38,.13);border-color:rgba(220,38,38,.3);color:#FCA5A5;}

.admin-main{flex:1;overflow-x:hidden;}
.admin-topbar{
 background:var(--blanc);border-bottom:1px solid #EEE;
 padding:1.2rem 2rem;display:flex;align-items:center;justify-content:space-between;
 box-shadow:0 1px 8px var(--shadow);
}
.admin-topbar h1{font-family:'Cormorant Garamond',serif;font-size:1.7rem;font-weight:700;color:var(--noir);}
.admin-topbar p{font-size:.8rem;color:#999;margin-top:.1rem;}
.admin-body{padding:2rem;}

.stats-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(195px,1fr));gap:1.3rem;margin-bottom:2rem;}
.stat-card{background:var(--blanc);border-radius:18px;padding:1.5rem;box-shadow:0 2px 14px var(--shadow);animation:fadeUp .4s ease both;border-bottom:3px solid transparent;}
.stat-card.s-or{border-bottom-color:var(--or2);}
.stat-card.s-green{border-bottom-color:#16A34A;}
.stat-card.s-blue{border-bottom-color:#2563EB;}
.stat-card.s-red{border-bottom-color:#DC2626;}
.stat-ico{font-size:2rem;margin-bottom:.6rem;}
.stat-val{font-family:'Cormorant Garamond',serif;font-size:2.3rem;font-weight:700;color:var(--noir);line-height:1;}
.stat-lbl{font-size:.73rem;color:#999;text-transform:uppercase;letter-spacing:.5px;margin-top:.3rem;}

.table-wrap{background:var(--blanc);border-radius:18px;overflow:hidden;box-shadow:0 2px 14px var(--shadow);}
.table-hdr{padding:1.2rem 1.5rem;border-bottom:1px solid #EEE;display:flex;align-items:center;justify-content:space-between;}
.table-hdr h3{font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:700;}
table{width:100%;border-collapse:collapse;}
thead{background:var(--noir);}
th{padding:.9rem 1.2rem;text-align:left;font-size:.71rem;font-weight:700;color:rgba(255,255,255,.6);text-transform:uppercase;letter-spacing:.5px;}
td{padding:.9rem 1.2rem;font-size:.84rem;border-bottom:1px solid #F5F5F5;vertical-align:middle;}
tr:last-child td{border-bottom:none;}
tr:hover td{background:#FAFAF5;}
.st-new{background:#FEF3C7;color:#92400E;padding:.22rem .7rem;border-radius:20px;font-size:.72rem;font-weight:700;}
.st-done{background:#D1FAE5;color:#065F46;padding:.22rem .7rem;border-radius:20px;font-size:.72rem;font-weight:700;}

.admin-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.3rem;}
.admin-card{background:var(--blanc);border-radius:18px;overflow:hidden;box-shadow:0 2px 14px var(--shadow);animation:fadeUp .4s ease both;transition:box-shadow .2s;border:1px solid rgba(0,0,0,.04);}
.admin-card:hover{box-shadow:0 8px 30px var(--shadow);}
.admin-card-img-wrap{height:175px;overflow:hidden;}
.admin-card-img-real{width:100%;height:100%;object-fit:cover;}
.admin-card-img-emoji{height:100%;display:flex;align-items:center;justify-content:center;font-size:4.5rem;}
.admin-card-body{padding:1rem 1.1rem;}
.admin-cat{font-size:.67rem;text-transform:uppercase;letter-spacing:1.5px;color:var(--or);font-weight:700;margin-bottom:.2rem;}
.admin-name{font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:700;margin-bottom:.25rem;}
.admin-info{font-size:.77rem;color:#999;margin-bottom:.3rem;}
.admin-price{font-family:'Cormorant Garamond',serif;font-size:1.2rem;font-weight:700;color:var(--noir);margin-bottom:.8rem;}
.admin-actions{display:flex;gap:.5rem;}
.btn-ed{flex:1;padding:.5rem;background:#FEF3C7;color:#92400E;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.78rem;transition:background .2s;}
.btn-ed:hover{background:#FDE68A;}
.btn-rm{flex:1;padding:.5rem;background:#FEE2E2;color:#DC2626;border:none;border-radius:8px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:.78rem;transition:background .2s;}
.btn-rm:hover{background:#FECACA;}

/* FORM MODAL ADMIN */
.pform-overlay{position:fixed;inset:0;z-index:500;background:rgba(10,10,10,.7);backdrop-filter:blur(4px);display:flex;align-items:flex-start;justify-content:center;padding:2rem 1rem;overflow-y:auto;animation:fadeIn .2s;}
.pform{background:var(--blanc);border-radius:22px;padding:2rem;width:100%;max-width:580px;position:relative;animation:modalIn .3s ease;margin:auto;border-top:4px solid var(--or2);}
.pform h2{font-family:'Cormorant Garamond',serif;font-size:1.6rem;margin-bottom:1.5rem;color:var(--noir);}
.checkbox-wrap{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.4rem;}
.chk-item{display:flex;align-items:center;gap:.3rem;font-size:.83rem;}
.chk-item input{width:auto;accent-color:var(--or);}

/* UPLOAD ZONE */
.upload-zone{
 border:2px dashed rgba(139,105,20,.3);border-radius:12px;
 padding:1.5rem;text-align:center;cursor:pointer;
 transition:all .2s;background:var(--gris);
 position:relative;overflow:hidden;
}
.upload-zone:hover{border-color:var(--or2);background:rgba(201,168,76,.05);}
.upload-zone input[type=file]{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%;}
.upload-zone-icon{font-size:2rem;margin-bottom:.5rem;}
.upload-zone p{font-size:.83rem;color:#888;}
.upload-zone strong{color:var(--or);}
.upload-preview{width:100%;height:140px;object-fit:cover;border-radius:10px;margin-top:.8rem;border:2px solid var(--or2);}

/* NOTIFS */
.notif-card{background:var(--blanc);border-radius:14px;padding:1.2rem 1.4rem;box-shadow:0 2px 12px var(--shadow);border-left:4px solid var(--or2);display:flex;gap:1rem;align-items:flex-start;margin-bottom:1rem;animation:fadeUp .4s ease both;}
.notif-emoji{font-size:1.8rem;flex-shrink:0;}
.notif-info{flex:1;}
.notif-info h4{font-weight:700;margin-bottom:.3rem;font-size:.95rem;}
.notif-info p{font-size:.81rem;color:#555;line-height:1.65;}
.notif-info small{color:#AAA;font-size:.72rem;}
.notif-right{display:flex;flex-direction:column;align-items:flex-end;gap:.5rem;flex-shrink:0;}

/* SETTINGS */
.sett-card{background:var(--blanc);border-radius:18px;padding:1.6rem;margin-bottom:1.3rem;box-shadow:0 2px 14px var(--shadow);}
.sett-card h3{font-family:'Cormorant Garamond',serif;font-size:1.3rem;margin-bottom:.4rem;color:var(--noir);}
.sett-card p{font-size:.83rem;color:#888;margin-bottom:1rem;line-height:1.6;}
.btn-save{background:linear-gradient(135deg,var(--or),var(--or2));color:var(--blanc);border:none;padding:.65rem 1.6rem;border-radius:10px;font-family:'DM Sans',sans-serif;font-weight:700;font-size:.85rem;cursor:pointer;transition:all .2s;box-shadow:0 2px 10px var(--or-shadow);}
.btn-save:hover{transform:translateY(-1px);box-shadow:0 4px 18px var(--or-shadow);}

@media(max-width:960px){.sidebar{display:none;}}
@media(max-width:680px){
 /* NAVBAR MOBILE */
 .nav{padding:0 .9rem;height:72px;}
 .nav-logo{height:52px;width:52px;}
 .nav-brand-slogan{display:none;}
 .nav-brand-name{font-size:1rem;}
 .nav-brand-name em{display:none;}
 .nav-link{display:none;}
 .nav-btn{font-size:.75rem!important;padding:.38rem .9rem;}

 /* FILTERS MOBILE — scroll horizontal une seule ligne */
 .filters-bar{
  padding:.65rem .9rem;
  flex-wrap:nowrap;
  overflow-x:auto;
  gap:.5rem;
  -webkit-overflow-scrolling:touch;
  scrollbar-width:none;
  top:72px;
 }
 .filters-bar::-webkit-scrollbar{display:none;}
 .filter-chip{
  white-space:nowrap;
  flex-shrink:0;
  font-size:.75rem;
  padding:.36rem .9rem;
 }
 .search-input{
  flex-shrink:0;
  width:120px;
  font-size:.8rem;
  margin-left:.2rem;
 }

 /* HERO */
 .hero{min-height:auto;padding:3.5rem 1.2rem 2.5rem;}
 .hero-logo{width:115px;height:115px;}
 .hero-stats{gap:1.2rem;}

 /* SHOP */
 .shop-section{padding:2rem .9rem;}
 .products-grid{grid-template-columns:1fr 1fr;gap:.7rem;}

 /* FORMS */
 .form-row{grid-template-columns:1fr;}

 /* ADMIN */
 .admin-body{padding:1rem;}
 .stats-grid{grid-template-columns:1fr 1fr;}

 /* FOOTER */
 footer{flex-direction:column;text-align:center;}
 .footer-right{text-align:center;}
}
`;

const CATS = ["all","boubou","wax","kente","kaftan","dashiki"];
const CAT_LBL = {all:"Tout",boubou:"Boubou",wax:"Wax",kente:"Kente",kaftan:"Kaftan",dashiki:"Dashiki"};
const SIZES = ["XS","S","M","L","XL","XXL","Unique"];
const BG_LIST = [["#F5E9D0","#E8C99A"],["#FFE8D0","#FFCA9A"],["#F0D0F5","#D9A0E8"],["#D0F0E0","#A0D8B8"],["#FFF5D0","#FFE08A"],["#F5F0FF","#E0D5FA"],["#E0EAF5","#B0C8E0"],["#FFF0D0","#FFDC90"]];
const fp = p => p?.toLocaleString("fr-FR") + " FCFA";
const fd = d => new Date(d).toLocaleDateString("fr-FR",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});

// ─── APP ────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("shop");
  const [settings, setSettings] = useState(() => {
    try { const s = localStorage.getItem("mdm_s"); return s ? JSON.parse(s) : { password: "admin123" }; }
    catch { return { password: "admin123" }; }
  });
  useEffect(() => { localStorage.setItem("mdm_s", JSON.stringify(settings)); }, [settings]);

  return (
    <>
      <style>{FONTS}{css}</style>
      {page === "shop"  && <ShopPage goAdmin={() => setPage("login")} />}
      {page === "login" && <LoginPage settings={settings} onOk={() => setPage("admin")} onBack={() => setPage("shop")} />}
      {page === "admin" && <AdminPage settings={settings} onLogout={() => setPage("shop")} onSaveSettings={s => setSettings(p => ({ ...p, ...s }))} />}
    </>
  );
}

// ─── SHOP ───────────────────────────────────────────────────────────────────
function ShopPage({ goAdmin }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);
  const [selected, setSelected] = useState(null);
  const shopRef = useRef(null);

  const fetchArticles = useCallback(async () => {
    try {
      setLoading(true); setError(null);
      const data = await articlesAPI.getAll({ categorie: filter, search });
      setArticles(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => { fetchArticles(); }, [fetchArticles]);

  return (
    <div>
      <nav className="nav">
        <div className="nav-left">
          <img src={LOGO_B64} alt="Logo" className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
          <div className="nav-brand">
            <div className="nav-brand-name">Miroir <em>de la Mode</em></div>
            <div className="nav-brand-slogan">La perfection de l'habillement</div>
          </div>
        </div>
        <div className="nav-right">
          <button className="nav-link" onClick={() => shopRef.current?.scrollIntoView({ behavior: "smooth" })}>Collection</button>
          <button className="nav-link" onClick={goAdmin}>Admin</button>
          <button className="nav-btn" onClick={() => shopRef.current?.scrollIntoView({ behavior: "smooth" })}>Commander</button>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-bg" /><div className="hero-orb" />
        <img src={LOGO_B64} alt="Logo" className="hero-logo" />
        <div className="hero-badge">Sor Saint-Louis · Sénégal</div>
        <h1>Miroir de la Mode</h1>
        <div className="hero-slogan">La perfection de l'habillement</div>
        <p>Votre nouvelle destination mode en ligne. Vente de costumes africains authentiques et divers accessoires de qualité.</p>
        <div className="hero-cta">
          <button className="btn-hero-primary" onClick={() => shopRef.current?.scrollIntoView({ behavior: "smooth" })}>Découvrir la Collection</button>
        </div>
        <div className="hero-stats">
          <div><div className="hero-stat-val">{articles.length}+</div><div className="hero-stat-lbl">Articles</div></div>
          <div><div className="hero-stat-val">100%</div><div className="hero-stat-lbl">Authentique</div></div>
          <div><div className="hero-stat-val">✓</div><div className="hero-stat-lbl">Qualité Premium</div></div>
        </div>
      </div>

      <div className="filters-bar" ref={shopRef}>
        {CATS.map(c => <button key={c} className={`filter-chip${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>{CAT_LBL[c]}</button>)}
        <input className="search-input" placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="shop-section">
        <div className="section-head">
          <div>
            <div className="section-title">Notre <span>Collection</span></div>
            <div className="section-sub">Cliquez sur un article pour passer votre commande</div>
          </div>
          {!loading && <span className="count-badge">{articles.length} article{articles.length > 1 ? "s" : ""}</span>}
        </div>

        {error && <div className="error-box">Erreur de connexion : {error}. Vérifiez votre backend.</div>}
        {loading ? (
          <div className="loader"><div className="spinner" /></div>
        ) : articles.length === 0 ? (
          <div className="empty"><div className="empty-icon">🔍</div><p>Aucun article trouvé.</p></div>
        ) : (
          <div className="products-grid">
            {articles.map((p, i) => <ProductCard key={p.id} p={p} i={i} onClick={() => setSelected(p)} />)}
          </div>
        )}
      </div>

      <div className="info-section">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="section-title" style={{ color: "#fff", fontSize: "2rem" }}>Nous <span>Contacter</span></div>
            <div style={{ fontFamily: "'Dancing Script',cursive", fontSize: "1.1rem", color: "rgba(255,255,255,.4)", marginTop: ".3rem" }}>On est là pour vous servir</div>
          </div>
          <div className="info-grid">
            <div className="info-card"><span className="info-card-line" /><h3>Notre Adresse</h3><p>Sor Saint-Louis<br />Sénégal</p></div>
            <div className="info-card"><span className="info-card-line" /><h3>Appelez-nous</h3><div className="info-contacts"><a href="tel:+221784744267">+221 78 474 42 67</a><a href="tel:+221783739218">+221 78 373 92 18</a></div></div>
            <div className="info-card"><span className="info-card-line" /><h3>Email</h3><div className="info-contacts"><a href="mailto:zizou2002zizou@gmail.com">zizou2002zizou@gmail.com</a></div></div>
            <div className="info-card"><span className="info-card-line" /><h3>Horaires</h3><p>Lun – Sam : 08h – 21h<br />Dim : 10h – 18h</p></div>
          </div>
        </div>
      </div>

      <footer>
        <div className="footer-left"><img src={LOGO_B64} alt="Logo" className="footer-logo" /><div><div className="footer-name">Miroir de la Mode</div><div className="footer-slogan">La perfection de l'habillement</div></div></div>
        <div className="footer-mid"><p>Sor Saint-Louis, Sénégal</p><p><a href="tel:+221784744267">+221 78 474 42 67</a> · <a href="tel:+221783739218">+221 78 373 92 18</a></p><p><a href="mailto:zizou2002zizou@gmail.com">zizou2002zizou@gmail.com</a></p></div>
        <div className="footer-right"><p>© 2025 Miroir de la Mode</p><p>Tous droits réservés</p></div>
      </footer>

      {selected && <OrderModal p={selected} onClose={() => setSelected(null)} onSuccess={() => { setSelected(null); }} />}
    </div>
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────────────────
function ProductCard({ p, i, onClick }) {
  const bg = BG_LIST[i % BG_LIST.length];
  return (
    <div className="product-card" style={{ animationDelay: `${i * 0.06}s` }} onClick={onClick}>
      {p.badge && <div className="badge-wrap"><span className={`badge ${p.badge.includes("%") ? "badge-promo" : p.badge === "Nouveau" ? "badge-new" : "badge-or"}`}>{p.badge}</span></div>}
      <div className="card-img-wrap" style={{ background: `linear-gradient(135deg,${bg[0]} 0%,${bg[1]} 100%)` }}>
        {p.photo_url ? <img src={p.photo_url} alt={p.nom} className="card-img-real" /> : <div className="card-img-emoji">{p.emoji || "👗"}</div>}
        <div className="card-img-overlay" />
      </div>
      <div className="card-body">
        <div className="card-cat">{CAT_LBL[p.categorie] || p.categorie}</div>
        <div className="card-name">{p.nom}</div>
        <div className="card-desc">{p.description}</div>
        <div className="card-tags">
          {p.tailles?.length > 0 && <span className="tag">{p.tailles.join(", ")}</span>}
          {p.matiere && <span className="tag">{p.matiere}</span>}
          {p.stock <= 5 && p.stock > 0 && <span className="tag" style={{ color: "#DC2626" }}>{p.stock} restants</span>}
        </div>
        <div className="card-footer">
          <div className="card-price">{fp(p.prix)}<br /><small>Disponible</small></div>
          <button className="btn-order" onClick={e => { e.stopPropagation(); onClick(); }}><span>Commander</span></button>
        </div>
      </div>
    </div>
  );
}

// ─── ORDER MODAL ─────────────────────────────────────────────────────────────
function OrderModal({ p, onClose, onSuccess }) {
  const [form, setForm] = useState({ taille: "", couleur: "", client_nom: "", client_telephone: "", client_adresse: "", note: "" });
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async e => {
    e.preventDefault(); setLoading(true); setError(null);
    try {
      await commandesAPI.create({
        article_id: p.id, article_nom: p.nom,
        article_prix: p.prix, article_photo: p.photo_url,
        ...form,
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        {!success ? (
          <>
            <div className="modal-hdr">
              {p.photo_url ? <img src={p.photo_url} alt={p.nom} className="modal-hdr-img" /> : <div className="modal-hdr-emoji">{p.emoji || "👗"}</div>}
              <div className="modal-hdr-info"><h2>{p.nom}</h2><p>{CAT_LBL[p.categorie]} · {p.matiere}</p></div>
              <div className="modal-hdr-price">{fp(p.prix)}</div>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>
            <div className="modal-body">
              {error && <div className="error-box">{error}</div>}
              <form onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group"><label>Taille *</label>
                    <select value={form.taille} onChange={e => set("taille", e.target.value)} required>
                      <option value="">Choisir...</option>
                      {(p.tailles || []).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label>Couleur *</label>
                    <select value={form.couleur} onChange={e => set("couleur", e.target.value)} required>
                      <option value="">Choisir...</option>
                      {(p.couleurs || []).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group"><label>Prénom & Nom *</label><input type="text" value={form.client_nom} onChange={e => set("client_nom", e.target.value)} placeholder="Ex: Fatou Diallo" required /></div>
                <div className="form-group"><label>Téléphone *</label><input type="tel" value={form.client_telephone} onChange={e => set("client_telephone", e.target.value)} placeholder="+221 77 000 00 00" required /></div>
                <div className="form-group"><label>Adresse de livraison</label><input type="text" value={form.client_adresse} onChange={e => set("client_adresse", e.target.value)} placeholder="Quartier, ville..." /></div>
                <div className="form-group"><label>Note</label><input type="text" value={form.note} onChange={e => set("note", e.target.value)} placeholder="Personnalisation, précisions..." /></div>
                <button type="submit" className="btn-submit" disabled={loading}>{loading ? "Envoi en cours..." : "Confirmer ma Commande"}</button>
              </form>
            </div>
          </>
        ) : (
          <div className="modal-body">
            <div className="success-wrap">
              <div className="success-icon">✅</div>
              <h2>Commande Confirmée !</h2>
              <p>Merci <strong>{form.client_nom}</strong> ! Votre commande a été enregistrée. L'équipe <strong>Miroir de la Mode</strong> vous contactera très prochainement.</p>
              <div className="success-details">
                <p>Article : <strong>{p.nom}</strong> — {form.taille} / {form.couleur}</p>
                <p>Prix : <strong>{fp(p.prix)}</strong></p>
                <p>Contact au : <strong>{form.client_telephone}</strong></p>
                {form.client_adresse && <p>Adresse : <strong>{form.client_adresse}</strong></p>}
              </div>
              <button className="btn-submit" onClick={onClose}>Retour à la boutique</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LOGIN ───────────────────────────────────────────────────────────────────
function LoginPage({ settings, onOk, onBack }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr]   = useState(false);
  const submit = e => {
    e.preventDefault();
    if ((user === "admin" || user === "zizou2002zizou@gmail.com") && pass === settings.password) { setErr(false); onOk(); }
    else setErr(true);
  };
  return (
    <div className="login-page">
      <div className="login-bg" />
      <div className="login-card">
        <img src={LOGO_B64} alt="Logo" className="login-logo" />
        <div className="login-brand">Miroir de la Mode</div>
        <div className="login-slogan">La perfection de l'habillement</div>
        <div className="login-sub">Espace Administration</div>
        {err && <div className="login-err">Identifiants incorrects.</div>}
        <form onSubmit={submit}>
          <div className="form-group" style={{ textAlign: "left" }}><label>Identifiant</label><input type="text" value={user} onChange={e => setUser(e.target.value)} placeholder="admin" required autoFocus /></div>
          <div className="form-group" style={{ textAlign: "left" }}><label>Mot de passe</label><input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" required /></div>
          <button type="submit" className="btn-submit" style={{ marginTop: "1rem" }}>Se connecter</button>
        </form>
        <p style={{ marginTop: "1.5rem", fontSize: ".8rem", color: "#bbb" }}><button className="link-btn" onClick={onBack}>← Retour à la boutique</button></p>
       </div>
    </div>
  );
}

// ─── ADMIN ───────────────────────────────────────────────────────────────────
function AdminPage({ settings, onLogout, onSaveSettings }) {
  const [sec, setSec]           = useState("dash");
  const [articles, setArticles] = useState([]);
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editP, setEditP]       = useState(null);

  const loadAll = useCallback(async () => {
    try {
      setLoading(true);
      const [arts, cmds] = await Promise.all([articlesAPI.getAll(), commandesAPI.getAll()]);
      setArticles(arts); setCommandes(cmds);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const newCnt = commandes.filter(c => c.statut === "nouveau").length;
  const rev    = commandes.reduce((s, c) => s + c.article_prix, 0);

  const handleMarkDone = async id => {
    await commandesAPI.updateStatut(id, "traite");
    setCommandes(p => p.map(c => c.id === id ? { ...c, statut: "traite" } : c));
  };
  const handleDel = async id => {
    if (!window.confirm("Supprimer cet article ?")) return;
    await articlesAPI.delete(id);
    setArticles(p => p.filter(a => a.id !== id));
  };
  const handleSave = async art => {
    if (art.id && articles.find(a => a.id === art.id)) {
      const updated = await articlesAPI.update(art.id, art);
      setArticles(p => p.map(a => a.id === art.id ? updated : a));
    } else {
      const created = await articlesAPI.create(art);
      setArticles(p => [created, ...p]);
    }
    setShowForm(false);
  };

  const SECS = [
    { id: "dash",     lbl: "Dashboard" },
    { id: "products", lbl: "Articles" },
    { id: "orders",   lbl: "Commandes", badge: newCnt },
    { id: "settings", lbl: "Paramètres" },
  ];

  return (
    <div className="admin-layout">
      <div className="sidebar">
        <div className="sidebar-head">
          <img src={LOGO_B64} alt="Logo" className="sidebar-logo" />
          <div><div className="sidebar-brand">Miroir <span>de la Mode</span></div><div className="sidebar-role">Admin Panel</div></div>
        </div>
        <div className="sidebar-nav">
          <div className="sidebar-lbl">Navigation</div>
          {SECS.map(s => (
            <button key={s.id} className={`sidebar-item${sec === s.id ? " active" : ""}`} onClick={() => setSec(s.id)}>
              {s.lbl}{s.badge > 0 && <span className="sidebar-badge">{s.badge}</span>}
            </button>
          ))}
        </div>
        <div className="sidebar-foot"><button className="logout-btn" onClick={onLogout}>Déconnexion</button></div>
      </div>
      <div className="admin-main">
        <div className="admin-topbar">
          <div><h1>{{ dash: "Dashboard", products: "Articles", orders: "Commandes", settings: "Paramètres" }[sec]}</h1><p>{new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p></div>
          {newCnt > 0 && <span className="st-new">{newCnt} nouvelle(s) commande(s)</span>}
        </div>
        <div className="admin-body">
          {loading ? <div className="loader"><div className="spinner" /></div> : (
            <>
              {sec === "dash"     && <DashSection articles={articles} commandes={commandes} rev={rev} newCnt={newCnt} onDone={handleMarkDone} />}
              {sec === "products" && <ProductsSection articles={articles} onAdd={() => { setEditP(null); setShowForm(true); }} onEdit={p => { setEditP(p); setShowForm(true); }} onDel={handleDel} />}
              {sec === "orders"   && <OrdersSection commandes={commandes} onDone={handleMarkDone} />}
              {sec === "settings" && <SettingsSection settings={settings} onSave={onSaveSettings} />}
            </>
          )}
        </div>
      </div>
      {showForm && <ProductFormModal product={editP} onClose={() => setShowForm(false)} onSave={handleSave} />}
    </div>
  );
}

function DashSection({ articles, commandes, rev, newCnt, onDone }) {
  const stats = [
    { val: commandes.length, lbl: "Commandes totales", cls: "s-or" },
    { val: articles.length,  lbl: "Articles en vente", cls: "s-blue" },
    { val: rev.toLocaleString("fr-FR"), lbl: "Revenu (FCFA)", cls: "s-green" },
    { val: newCnt,           lbl: "Nouvelles commandes", cls: "s-red" },
  ];
  return (
    <>
      <div className="stats-grid">
        {stats.map((s, i) => <div key={i} className={`stat-card ${s.cls}`} style={{ animationDelay: `${i * 0.08}s` }}><div className="stat-val">{s.val}</div><div className="stat-lbl">{s.lbl}</div></div>)}
      </div>
      <div className="table-wrap">
        <div className="table-hdr"><h3>Dernières Commandes</h3><span style={{ fontSize: ".8rem", color: "#999" }}>{commandes.length} total</span></div>
        {commandes.length === 0 ? <div className="empty" style={{ padding: "2rem" }}><p>Aucune commande.</p></div> : (
          <table>
            <thead><tr><th>Client</th><th>Article</th><th>Taille</th><th>Téléphone</th><th>Date</th><th>Statut</th><th>Action</th></tr></thead>
            <tbody>
              {commandes.slice(0, 10).map(c => (
                <tr key={c.id}>
                  <td><strong>{c.client_nom}</strong></td>
                  <td>{c.article_nom}</td>
                  <td><span className="tag">{c.taille}</span> <span className="tag">{c.couleur}</span></td>
                  <td>{c.client_telephone}</td>
                  <td style={{ fontSize: ".77rem", color: "#999" }}>{fd(c.created_at)}</td>
                  <td><span className={c.statut === "nouveau" ? "st-new" : c.statut === "traite" ? "st-done" : "st-cancel"}>{c.statut}</span></td>
                  <td>{c.statut === "nouveau" && <button className="btn-ed" onClick={() => onDone(c.id)}>Traité</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

function ProductsSection({ articles, onAdd, onEdit, onDel }) {
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <div className="section-title" style={{ fontSize: "1.6rem" }}>Articles <span>({articles.length})</span></div>
        <button className="btn-save" onClick={onAdd}>+ Ajouter</button>
      </div>
      {articles.length === 0 ? <div className="empty"><p>Aucun article.</p></div> : (
        <div className="admin-grid">
          {articles.map((p, i) => {
            const bg = BG_LIST[i % BG_LIST.length];
            return (
              <div key={p.id} className="admin-card" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="admin-card-img" style={{ background: `linear-gradient(135deg,${bg[0]},${bg[1]})` }}>
                  {p.photo_url ? <img src={p.photo_url} alt={p.nom} /> : <div className="admin-card-img-emoji">{p.emoji || "👗"}</div>}
                </div>
                <div className="admin-card-body">
                  <div className="admin-cat">{CAT_LBL[p.categorie] || p.categorie}</div>
                  <div className="admin-name">{p.nom}</div>
                  <div className="admin-info">Stock: {p.stock} · {(p.tailles || []).join(", ")}</div>
                  <div className="admin-price">{fp(p.prix)}</div>
                  <div className="admin-actions">
                    <button className="btn-ed" onClick={() => onEdit(p)}>Modifier</button>
                    <button className="btn-rm" onClick={() => onDel(p.id)}>Supprimer</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

function OrdersSection({ commandes, onDone }) {
  if (!commandes.length) return <div className="empty"><p>Aucune commande.</p></div>;
  return (
    <div>
      {commandes.map((c, i) => (
        <div key={c.id} className="notif-card" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="notif-info">
            <h4>{c.article_nom} — {fp(c.article_prix)}</h4>
            <p>Client : {c.client_nom} · Tel : {c.client_telephone} · {c.taille} / {c.couleur}</p>
            {c.client_adresse && <p>Adresse : {c.client_adresse}</p>}
            {c.note && <p>Note : {c.note}</p>}
            <small>{fd(c.created_at)}</small>
          </div>
          <div className="notif-right">
            <span className={c.statut === "nouveau" ? "st-new" : c.statut === "traite" ? "st-done" : "st-cancel"}>{c.statut}</span>
            {c.statut === "nouveau" && <button className="btn-ed" onClick={() => onDone(c.id)}>Traité</button>}
          </div>
        </div>
      ))}
    </div>
  );
}

function SettingsSection({ settings, onSave }) {
  const [pass, setPass] = useState("");
  return (
    <div style={{ maxWidth: "620px" }}>
      <div className="sett-card">
        <h3>Changer le mot de passe Admin</h3>
        <p>Mot de passe actuel utilisé pour accéder au panneau d'administration.</p>
        <div className="form-group"><label>Nouveau mot de passe</label><input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Minimum 6 caractères" style={{ maxWidth: "280px" }} /></div>
        <button className="btn-save" onClick={() => { if (pass.length < 6) { alert("6 caractères minimum !"); return; } onSave({ password: pass }); setPass(""); alert("Mot de passe mis à jour !"); }}>Mettre à jour</button>
      </div>
      <div className="sett-card" style={{ background: "#FFFBF0", border: "1px solid rgba(139,105,20,.15)" }}>
        <h3>Stack technique</h3>
        <p>
          <strong>Frontend</strong> : React + Vite → Vercel<br />
          <strong>Backend</strong> : Node.js + Express → Render<br />
          <strong>Base de données</strong> : PostgreSQL → Supabase<br />
          <strong>Photos</strong> : Cloudinary<br />
          <strong>Emails</strong> : Resend (notification à chaque commande)
        </p>
      </div>
    </div>
  );
}

// ─── PRODUCT FORM ─────────────────────────────────────────────────────────────
function ProductFormModal({ product, onClose, onSave }) {
  const isEdit = !!product;
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    id: product?.id || null,
    nom: product?.nom || "",
    emoji: product?.emoji || "👗",
    photo_url: product?.photo_url || null,
    categorie: product?.categorie || "",
    prix: product?.prix || "",
    stock: product?.stock || "",
    description: product?.description || "",
    couleurs: (product?.couleurs || []).join(", "),
    matiere: product?.matiere || "",
    badge: product?.badge || "",
    tailles: product?.tailles || [],
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleSz = s => setForm(f => ({ ...f, tailles: f.tailles.includes(s) ? f.tailles.filter(x => x !== s) : [...f.tailles, s] }));

  const handlePhoto = async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const url = await uploadAPI.uploadPhoto(file);
      set("photo_url", url);
    } catch (err) {
      alert("Erreur upload : " + err.message);
    } finally {
      setUploading(false);
    }
  };

  const submit = async e => {
    e.preventDefault();
    const couleurs = form.couleurs.split(",").map(c => c.trim()).filter(Boolean);
    await onSave({ ...form, prix: parseInt(form.prix), stock: parseInt(form.stock) || 0, couleurs: couleurs.length ? couleurs : ["Standard"], tailles: form.tailles.length ? form.tailles : ["M", "L"] });
  };

  return (
    <div className="pform-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="pform">
        <button className="modal-close" style={{ position: "absolute", top: "1rem", right: "1.2rem", background: "#eee", color: "#333" }} onClick={onClose}>✕</button>
        <h2>{isEdit ? "Modifier l'Article" : "Ajouter un Article"}</h2>
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group"><label>Nom *</label><input type="text" value={form.nom} onChange={e => set("nom", e.target.value)} placeholder="Ex: Grand Boubou Royal" required /></div>
            <div className="form-group"><label>Emoji</label><input type="text" value={form.emoji} onChange={e => set("emoji", e.target.value)} placeholder="👗" maxLength={4} /></div>
          </div>

          <div className="form-group">
            <label>Photo du vêtement</label>
            <div className="upload-zone">
              <input type="file" accept="image/*" onChange={handlePhoto} ref={fileRef} />
              <p>{uploading ? "Upload en cours..." : <><strong>Cliquer pour choisir une photo</strong> depuis votre appareil</>}</p>
              <p style={{ fontSize: ".75rem", marginTop: ".3rem" }}>JPG, PNG, WEBP — Max 5MB</p>
            </div>
            {form.photo_url && (
              <div style={{ marginTop: ".5rem", position: "relative", display: "inline-block" }}>
                <img src={form.photo_url} alt="Aperçu" className="upload-preview" />
                <button type="button" onClick={() => set("photo_url", null)} style={{ position: "absolute", top: "4px", right: "4px", background: "#DC2626", color: "#fff", border: "none", borderRadius: "50%", width: "22px", height: "22px", cursor: "pointer", fontSize: ".75rem" }}>✕</button>
              </div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group"><label>Catégorie *</label>
              <select value={form.categorie} onChange={e => set("categorie", e.target.value)} required>
                <option value="">Choisir...</option>
                {CATS.filter(c => c !== "all").map(c => <option key={c} value={c}>{CAT_LBL[c]}</option>)}
              </select>
            </div>
            <div className="form-group"><label>Badge</label><input type="text" value={form.badge} onChange={e => set("badge", e.target.value)} placeholder="Nouveau, -20%..." /></div>
          </div>
          <div className="form-row">
            <div className="form-group"><label>Prix (FCFA) *</label><input type="number" value={form.prix} onChange={e => set("prix", e.target.value)} placeholder="25000" min="0" required /></div>
            <div className="form-group"><label>Stock</label><input type="number" value={form.stock} onChange={e => set("stock", e.target.value)} placeholder="10" min="0" /></div>
          </div>
          <div className="form-group"><label>Description</label><input type="text" value={form.description} onChange={e => set("description", e.target.value)} placeholder="Description courte..." /></div>
          <div className="form-group"><label>Matière</label><input type="text" value={form.matiere} onChange={e => set("matiere", e.target.value)} placeholder="Bazin riche, Wax 100% coton..." /></div>
          <div className="form-group">
            <label>Tailles disponibles</label>
            <div className="checkbox-wrap">{SIZES.map(s => <label key={s} className="chk-item"><input type="checkbox" checked={form.tailles.includes(s)} onChange={() => toggleSz(s)} />{s}</label>)}</div>
          </div>
          <div className="form-group"><label>Couleurs (séparées par virgules)</label><input type="text" value={form.couleurs} onChange={e => set("couleurs", e.target.value)} placeholder="Blanc, Bleu nuit, Or champagne..." /></div>
          <button type="submit" className="btn-submit" disabled={uploading}>{uploading ? "Upload en cours..." : "Enregistrer l'article"}</button>
        </form>
      </div>
    </div>
  );
}