"use client";
import { useState } from "react";
import { useHref, useL } from "@/lib/i18n";
import { track } from "@/lib/config";
import "./nexa-os.css";

/*
 * Vista previa navegable de Nexa OS.
 * Todos los negocios, opiniones y números son EJEMPLOS ficticios (se aclara en pantalla).
 */

type T2 = [string, string];
type Pain = { t: T2; n: number };
type Lead = {
  k: string; name: string; rubro: T2; zona: string; rating: number; reviews: number; score: number; color: string;
  pains: Pain[]; quotes: { q: T2; s: T2 }[]; opp: T2; tags: T2[];
};

const LEADS: Lead[] = [
  { k: "molino", name: "Café Molino", rubro: ["Cafetería", "Cafeteria"], zona: "Nueva Córdoba", rating: 4.1, reviews: 312, score: 86, color: "#F2B544",
    pains: [{ t: ["Tardan en responder por WhatsApp", "Demoram para responder no WhatsApp"], n: 41 }, { t: ["No se puede reservar online", "Não dá para reservar online"], n: 28 }, { t: ["La carta online está desactualizada", "O cardápio online está desatualizado"], n: 19 }],
    quotes: [{ q: ["“Escribí tres veces para reservar y nunca me contestaron.”", "“Escrevi três vezes para reservar e nunca me responderam.”"], s: ["Opinión de Google · hace 2 semanas", "Avaliação no Google · há 2 semanas"] },
      { q: ["“El café increíble, pero los precios de la web no son los reales.”", "“O café é incrível, mas os preços do site não são os reais.”"], s: ["Opinión de Google · hace 1 mes", "Avaliação no Google · há 1 mês"] }],
    opp: ["Tienen buen producto y pierden reservas por no contestar a tiempo. Un sistema que responda WhatsApp y tome reservas solo les recupera clientes desde la primera semana.", "Têm um bom produto e perdem reservas por não responder a tempo. Um sistema que responde no WhatsApp e faz reservas sozinho recupera clientes já na primeira semana."],
    tags: [["Respuestas automáticas", "Respostas automáticas"], ["Reservas online", "Reservas online"], ["Carta digital", "Cardápio digital"]] },
  { k: "lumen", name: "Lumen Estética", rubro: ["Clínica estética", "Clínica estética"], zona: "Cerro de las Rosas", rating: 3.8, reviews: 154, score: 79, color: "#E88BB4",
    pains: [{ t: ["Turnos que se pisan o se pierden", "Horários que se sobrepõem ou se perdem"], n: 36 }, { t: ["Nadie confirma el turno", "Ninguém confirma o horário"], n: 25 }, { t: ["Precios poco claros", "Preços pouco claros"], n: 14 }],
    quotes: [{ q: ["“Llegué y mi turno no estaba anotado.”", "“Cheguei e meu horário não estava marcado.”"], s: ["Opinión de Google · hace 3 semanas", "Avaliação no Google · há 3 semanas"] },
      { q: ["“Me cobraron distinto a lo que me dijeron por mensaje.”", "“Me cobraram diferente do que disseram por mensagem.”"], s: ["Opinión de Google · hace 2 meses", "Avaliação no Google · há 2 meses"] }],
    opp: ["El problema es la agenda: turnos en papel y confirmaciones a mano. Agenda online con recordatorios automáticos baja el ausentismo y ordena el día.", "O problema é a agenda: horários no papel e confirmações à mão. Agenda online com lembretes automáticos reduz as faltas e organiza o dia."],
    tags: [["Agenda online", "Agenda online"], ["Recordatorios", "Lembretes"], ["Lista de precios", "Tabela de preços"]] },
  { k: "andes", name: "Andes Propiedades", rubro: ["Inmobiliaria", "Imobiliária"], zona: "Centro", rating: 4.3, reviews: 98, score: 72, color: "#7FB2FF",
    pains: [{ t: ["No vuelven a llamar", "Não retornam as ligações"], n: 31 }, { t: ["Fichas con datos viejos", "Anúncios com dados antigos"], n: 22 }, { t: ["Web lenta en el celular", "Site lento no celular"], n: 12 }],
    quotes: [{ q: ["“Consulté por un departamento y me respondieron a la semana.”", "“Perguntei por um apartamento e me responderam depois de uma semana.”"], s: ["Opinión de Google · hace 1 mes", "Avaliação no Google · há 1 mês"] },
      { q: ["“La propiedad ya estaba alquilada pero seguía publicada.”", "“O imóvel já estava alugado mas continuava anunciado.”"], s: ["Opinión de Google · hace 3 meses", "Avaliação no Google · há 3 meses"] }],
    opp: ["Les llegan consultas pero no las siguen. Un CRM que asigne cada consulta y avise si nadie respondió en 2 horas convierte más visitas en operaciones.", "Recebem contatos mas não acompanham. Um CRM que distribui cada contato e avisa se ninguém respondeu em 2 horas converte mais visitas em negócios."],
    tags: [["CRM", "CRM"], ["Alertas de seguimiento", "Alertas de acompanhamento"], ["Web rápida", "Site rápido"]] },
  { k: "pulso", name: "Pulso Gym", rubro: ["Gimnasio", "Academia"], zona: "General Paz", rating: 4.0, reviews: 221, score: 64, color: "#5BD69A",
    pains: [{ t: ["Cobros y cuotas desordenados", "Cobranças e mensalidades desorganizadas"], n: 24 }, { t: ["Clases llenas sin aviso", "Aulas lotadas sem aviso"], n: 18 }, { t: ["Poca info en Instagram", "Pouca informação no Instagram"], n: 9 }],
    quotes: [{ q: ["“Me cobraron dos veces la cuota y tardaron en devolverla.”", "“Me cobraram a mensalidade duas vezes e demoraram para devolver.”"], s: ["Opinión de Google · hace 1 mes", "Avaliação no Google · há 1 mês"] },
      { q: ["“Fui a la clase y ya no había lugar.”", "“Fui para a aula e já não tinha vaga.”"], s: ["Opinión de Google · hace 2 semanas", "Avaliação no Google · há 2 semanas"] }],
    opp: ["Cuotas y cupos se llevan a mano. Un portal de socios con reserva de clases y cobro automático saca trabajo administrativo y quejas.", "Mensalidades e vagas são controladas à mão. Um portal de alunos com reserva de aulas e cobrança automática tira trabalho administrativo e reclamações."],
    tags: [["Portal de socios", "Portal de alunos"], ["Cobro automático", "Cobrança automática"], ["Reserva de clases", "Reserva de aulas"]] },
];

const RUBROS: T2[] = [["Todos", "Todos"], ["Cafetería", "Cafeteria"], ["Clínica estética", "Clínica estética"], ["Inmobiliaria", "Imobiliária"], ["Gimnasio", "Academia"]];

const COMP = [
  { me: true, name: "Café Molino", ig: "8,4 mil", igd: "+3%", posts: "2 / sem", eng: "1,9%", g: "4,1", ads: false },
  { name: "Tostado Café", ig: "21,7 mil", igd: "+11%", posts: "5 / sem", eng: "4,6%", g: "4,6", ads: true },
  { name: "Grano Norte", ig: "12,1 mil", igd: "+6%", posts: "4 / sem", eng: "3,2%", g: "4,4", ads: true },
  { name: "La Esquina Bar", ig: "5,2 mil", igd: "−1%", posts: "1 / sem", eng: "1,1%", g: "3,9", ads: false },
];

const POSTS: { t: T2; c: string; img?: string; l: string; e: string; who: string }[] = [
  { t: ["Reel · detrás de barra", "Reel · atrás do balcão"], c: "linear-gradient(160deg,#5b3a24,#1b120c)", img: "/nexa-os/barra.jpg", l: "4,8 mil", e: "6,2%", who: "Tostado Café" },
  { t: ["Carrusel · desayunos", "Carrossel · cafés da manhã"], c: "linear-gradient(160deg,#7a5b2e,#2a1d0e)", img: "/nexa-os/menu.jpg", l: "2,1 mil", e: "3,9%", who: "Grano Norte" },
  { t: ["Reel · extracción", "Reel · extração"], c: "linear-gradient(160deg,#3f4a3a,#121611)", img: "/nexa-os/extraccion.jpg", l: "3,6 mil", e: "5,1%", who: "Tostado Café" },
  { t: ["Foto · producto", "Foto · produto"], c: "linear-gradient(160deg,#4a3c35,#16110e)", img: "/nexa-os/granos.jpg", l: "310", e: "1,2%", who: "Café Molino" },
  { t: ["Reel · tostado", "Reel · torra"], c: "linear-gradient(160deg,#2e3d4a,#0e1317)", img: "/nexa-os/tostado.jpg", l: "2,9 mil", e: "4,4%", who: "Grano Norte" },
  { t: ["Historia · latte art", "Story · latte art"], c: "linear-gradient(160deg,#5a2e2e,#1a0d0d)", img: "/nexa-os/latte.jpg", l: "1,4 mil", e: "2,8%", who: "La Esquina Bar" },
];
const TRENDS: { t: T2; s: T2; v: string }[] = [
  { t: ["Reels “un día en la barra”", "Reels “um dia no balcão”"], s: ["Formato que más crece en tu rubro", "Formato que mais cresce no seu setor"], v: "+64%" },
  { t: ["#cafedeespecialidad", "#cafeespecial"], s: ["Hashtag en alza en tu ciudad", "Hashtag em alta na sua cidade"], v: "+38%" },
  { t: ["Publicar entre 8 y 9 h", "Publicar entre 8 e 9 h"], s: ["Mejor horario según tu público", "Melhor horário para o seu público"], v: "+22%" },
];

const ICONS: Record<string, React.ReactNode> = {
  radar: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><path d="M12 12l6-6" /></>,
  comp: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></>,
  num: <><path d="M3 17l6-6 4 4 8-8" /><path d="M15 7h6v6" /></>,
  crm: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /></>,
  inbox: <><path d="M3 13l3-8h12l3 8v6H3z" /><path d="M3 13h5l1 2h6l1-2h5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
};
const Ico = ({ n }: { n: string }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[n]}</svg>
);

type View = "radar" | "comp" | "ig" | "num";

export default function NexaOsTour() {
  const L = useL();
  const href = useHref();
  const t = (x: T2) => L(x[0], x[1]);
  const [view, setView] = useState<View>("radar");
  const [rubro, setRubro] = useState(0);
  const [sel, setSel] = useState("molino");
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const VIEWS: { k: View; icon: string; label: T2 }[] = [
    { k: "radar", icon: "radar", label: ["Radar de clientes", "Radar de clientes"] },
    { k: "comp", icon: "comp", label: ["Competencia", "Concorrência"] },
    { k: "ig", icon: "ig", label: ["Instagram y tendencias", "Instagram e tendências"] },
    { k: "num", icon: "num", label: ["Números", "Números"] },
  ];
  const go = (k: View) => { setView(k); track("nexa_os_demo", { view: k }); };

  const leads = LEADS.filter((l) => rubro === 0 || l.rubro[0] === RUBROS[rubro]![0]);
  const lead = LEADS.find((l) => l.k === sel) ?? LEADS[0]!;
  const max = Math.max(...lead.pains.map((p) => p.n));
  const scoreStyle = (s: number) => ({ background: s >= 80 ? "rgba(91,214,154,.15)" : s >= 70 ? "rgba(242,181,68,.15)" : "rgba(255,255,255,.06)", color: s >= 80 ? "#5BD69A" : s >= 70 ? "#F2B544" : "#8A96A3" });

  return (
    <section className="nos" aria-labelledby="nos-title">
      <div className="nos-wrap">
        <a className="nos-back" href={href("/")}>← {L("Volver a Nexa", "Voltar para a Nexa")}</a>
        <div className="nos-head">
          <span className="nos-kick">Nexa OS · {L("Vista previa", "Prévia")}</span>
          <h1 id="nos-title">{L("Así se ve", "Assim é")} <em>{L("por dentro", "por dentro")}</em></h1>
          <p>{L("Es el sistema con el que manejamos Nexa. Recorrelo: buscá clientes, entendé qué les duele, mirá a la competencia y qué funciona en Instagram, todo en un mismo lugar.", "É o sistema que usamos para gerir a Nexa. Explore: encontre clientes, entenda as dores deles, veja a concorrência e o que funciona no Instagram, tudo num só lugar.")}</p>
          <p className="nos-medida"><b>{L("Todo a tu medida.", "Tudo sob medida.")}</b> {L("Esta es una muestra: armamos tu sistema con los módulos que tu negocio necesite, ni más ni menos.", "Isto é uma amostra: montamos o seu sistema com os módulos que o seu negócio precisa, nem mais nem menos.")}</p>
        </div>

        <div className="nos-tabs-mob" role="tablist">
          {VIEWS.map((v) => <button key={v.k} role="tab" aria-selected={view === v.k} className={view === v.k ? "on" : ""} onClick={() => go(v.k)}>{t(v.label)}</button>)}
        </div>

        <div className="nos-app">
          <aside className="nos-side" aria-label={L("Módulos", "Módulos")}>
            <div className="nos-brand"><i>N</i>NEXA OS</div>
            <span className="nos-grp">{L("Inteligencia", "Inteligência")}</span>
            {VIEWS.map((v) => (
              <button key={v.k} className={`nos-nav${view === v.k ? " on" : ""}`} onClick={() => go(v.k)}>
                <Ico n={v.icon} />{t(v.label)}{v.k === "radar" && view !== "radar" && <span className="dot" />}
              </button>
            ))}
            <span className="nos-grp">{L("Ventas", "Vendas")}</span>
            <span className="nos-nav muted"><Ico n="crm" />CRM</span>
            <span className="nos-nav muted"><Ico n="inbox" />{L("Bandeja de entrada", "Caixa de entrada")}</span>
            <span className="nos-nav muted"><Ico n="mail" />{L("Campañas de mail", "Campanhas de e-mail")}</span>
            <p className="nos-ex"><b>{L("EJEMPLO", "EXEMPLO")}</b><br />{L("Negocios, opiniones y números de esta vista previa son ficticios.", "Negócios, avaliações e números desta prévia são fictícios.")}</p>
          </aside>

          <div className="nos-main">
            {view === "radar" && (
              <>
                <div className="nos-top">
                  <div><h2>{L("Radar de clientes", "Radar de clientes")}</h2><p>{L("Negocios de tu zona que necesitan lo que vendés, ordenados por oportunidad.", "Negócios da sua região que precisam do que você vende, ordenados por oportunidade.")}</p></div>
                  <span className="nos-chip"><Ico n="radar" />Córdoba · 2 km</span>
                </div>
                <div className="nos-tip"><span className="n">1</span><span><b>{L("Elegí un negocio", "Escolha um negócio")}</b> {L("y mirá sus dolores reales, sacados de lo que dicen sus clientes en las opiniones de Google.", "e veja as dores reais dele, tiradas do que os clientes dizem nas avaliações do Google.")}</span></div>
                <div className="nos-radar">
                  <div>
                    <div className="nos-filters">
                      {RUBROS.map((r, i) => <button key={r[0]} className={`nos-f${rubro === i ? " on" : ""}`} onClick={() => setRubro(i)}>{t(r)}</button>)}
                    </div>
                    <div className="nos-list">
                      {leads.map((l) => (
                        <button key={l.k} className={`nos-lead${l.k === lead.k ? " on" : ""}`} onClick={() => { setSel(l.k); track("nexa_os_demo", { view: "radar", lead: l.k }); }}>
                          <span className="nos-av" style={{ background: l.color }}>{l.name[0]}</span>
                          <span><b>{l.name}</b><small>{t(l.rubro)} · {l.zona} · ★ {l.rating.toString().replace(".", ",")}</small></span>
                          <span className="nos-score" style={scoreStyle(l.score)}>{l.score}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="nos-detail" key={lead.k}>
                    <div className="nos-dh">
                      <div><h3>{lead.name}</h3><small>{t(lead.rubro)} · {lead.zona}</small></div>
                      <div style={{ textAlign: "right" }}><span className="nos-stars">{"★".repeat(Math.round(lead.rating))}{"☆".repeat(5 - Math.round(lead.rating))}</span><br /><small style={{ color: "var(--nm)", fontSize: 12 }}>{lead.rating.toString().replace(".", ",")} · {lead.reviews} {L("opiniones", "avaliações")}</small></div>
                    </div>
                    <div className="nos-cols">
                      <div>
                        <span className="nos-lbl">{L("Dolores detectados", "Dores detectadas")}</span>
                        {lead.pains.map((p) => (
                          <div className="nos-pain" key={p.t[0]}>
                            <div>{t(p.t)}<span>{p.n} {L("menciones", "menções")}</span></div>
                            <div className="nos-bar"><i style={{ width: `${(p.n / max) * 100}%` }} /></div>
                          </div>
                        ))}
                      </div>
                      <div>
                        <span className="nos-lbl">{L("Lo que dicen", "O que dizem")}</span>
                        {lead.quotes.map((q) => <div className="nos-rev" key={q.q[0]}>{t(q.q)}<small>{t(q.s)}</small></div>)}
                      </div>
                    </div>
                    <div className="nos-opp">
                      <span className="nos-lbl" style={{ color: "#5BD69A" }}>{L("Oportunidad para vos", "Oportunidade para você")} · {lead.score}/100</span>
                      <p>{t(lead.opp)}</p>
                      <div className="tags">{lead.tags.map((g) => <span key={g[0]}>{t(g)}</span>)}</div>
                    </div>
                    <div className="nos-act">
                      <button className="nos-btn" onClick={() => setAdded((a) => ({ ...a, [lead.k]: true }))}>{added[lead.k] ? L("✓ En el CRM", "✓ No CRM") : L("Sumar al CRM", "Adicionar ao CRM")}</button>
                      <button className="nos-btn ghost" onClick={() => go("comp")}>{L("Ver su competencia →", "Ver a concorrência →")}</button>
                    </div>
                    {added[lead.k] && <p className="nos-toast">{L("Listo: queda en el CRM con sus dolores anotados para la primera llamada.", "Pronto: fica no CRM com as dores anotadas para a primeira ligação.")}</p>}
                  </div>
                </div>
              </>
            )}

            {view === "comp" && (
              <>
                <div className="nos-top">
                  <div><h2>{L("Competencia", "Concorrência")}</h2><p>{L("Cómo está tu negocio frente a los de tu zona, actualizado cada semana.", "Como seu negócio está frente aos da região, atualizado toda semana.")}</p></div>
                  <span className="nos-chip">{L("Rubro: cafeterías", "Setor: cafeterias")}</span>
                </div>
                <div className="nos-tip"><span className="n">2</span><span><b>{L("Compará en un vistazo", "Compare num relance")}</b> {L("seguidores, cuánto publican, qué tanto interactúa su público, su nota en Google y si están pautando.", "seguidores, quanto publicam, quanto o público interage, a nota no Google e se estão anunciando.")}</span></div>
                <div style={{ overflowX: "auto" }}>
                  <table className="nos-table">
                    <thead><tr><th>{L("Negocio", "Negócio")}</th><th>Instagram</th><th>{L("Publica", "Publica")}</th><th>{L("Interacción", "Engajamento")}</th><th>Google</th><th>{L("Anuncios", "Anúncios")}</th></tr></thead>
                    <tbody>
                      {COMP.map((c) => (
                        <tr key={c.name} className={c.me ? "me" : ""}>
                          <td><b>{c.name}</b>{c.me && <small style={{ color: "var(--na)", marginLeft: 6 }}>{L("tu cliente", "seu cliente")}</small>}</td>
                          <td>{c.ig} <small className={c.igd.startsWith("−") ? "nos-dn" : "nos-up"}>{c.igd}</small></td>
                          <td>{c.posts}</td><td>{c.eng}</td><td>★ {c.g}</td>
                          <td>{c.ads ? <span className="nos-up">{L("Activos", "Ativos")}</span> : <span style={{ color: "var(--nm)" }}>—</span>}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="nos-insights">
                  <div className="nos-card"><b>{L("Publican el doble", "Publicam o dobro")}</b><p>{L("Los dos que más crecen suben 4 a 5 contenidos por semana, casi todos reels.", "Os dois que mais crescem postam 4 a 5 conteúdos por semana, quase todos reels.")}</p></div>
                  <div className="nos-card"><b>{L("Pautan y se nota", "Anunciam e dá resultado")}</b><p>{L("Los que tienen anuncios activos ganan seguidores 3 veces más rápido.", "Os que têm anúncios ativos ganham seguidores 3 vezes mais rápido.")}</p></div>
                  <div className="nos-card"><b>{L("Responden mejor", "Respondem melhor")}</b><p>{L("Su nota en Google es más alta porque contestan las opiniones.", "A nota no Google é mais alta porque respondem às avaliações.")}</p></div>
                </div>
              </>
            )}

            {view === "ig" && (
              <>
                <div className="nos-top">
                  <div><h2>{L("Instagram y tendencias", "Instagram e tendências")}</h2><p>{L("Lo que mejor le funciona a tu rubro esta semana.", "O que melhor funciona no seu setor esta semana.")}</p></div>
                  <span className="nos-chip">{L("Últimos 7 días", "Últimos 7 dias")}</span>
                </div>
                <div className="nos-tip"><span className="n">3</span><span><b>{L("Copiá lo que funciona", "Use o que funciona")}</b> {L("con tu estilo: las publicaciones con más interacción de la competencia y lo que está en tendencia.", "com o seu estilo: as publicações com mais engajamento da concorrência e o que está em alta.")}</span></div>
                <div className="nos-ig">
                  <div>
                    <span className="nos-lbl">{L("Publicaciones que más funcionaron", "Publicações que mais funcionaram")}</span>
                    <div className="nos-posts">
                      {POSTS.map((p) => (
                        <div className="nos-post" key={p.t[0]}>
                          <div className="ph" style={{ background: p.img ? `center/cover url(${p.img})` : p.c }}><em>{p.who}</em><span className="fmt">{t(p.t).split(" · ")[0]}</span></div>
                          <div className="m"><span>♥ <b>{p.l}</b></span><span>{p.e}</span></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="nos-lbl">{L("En tendencia", "Em alta")}</span>
                    {TRENDS.map((x) => <div className="nos-trend" key={x.t[0]}><div>{t(x.t)}<small>{t(x.s)}</small></div><span>{x.v}</span></div>)}
                    <div className="nos-opp" style={{ marginTop: 16 }}>
                      <span className="nos-lbl" style={{ color: "#5BD69A" }}>{L("Idea sugerida", "Ideia sugerida")}</span>
                      <p>{L("Un reel de 15 segundos mostrando cómo preparan el café de la mañana, publicado a las 8:30.", "Um reel de 15 segundos mostrando como preparam o café da manhã, publicado às 8h30.")}</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {view === "num" && (
              <>
                <div className="nos-top">
                  <div><h2>{L("Números", "Números")}</h2><p>{L("Cómo viene la prospección este mes.", "Como está a prospecção este mês.")}</p></div>
                  <span className="nos-chip">{L("Este mes", "Este mês")}</span>
                </div>
                <div className="nos-tip"><span className="n">4</span><span><b>{L("Todo medido", "Tudo medido")}</b> {L("desde el negocio encontrado hasta la propuesta enviada, para saber qué funciona y qué no.", "do negócio encontrado até a proposta enviada, para saber o que funciona e o que não.")}</span></div>
                <div className="nos-kpis">
                  {[[L("Negocios encontrados", "Negócios encontrados"), "248", "+18%", true], [L("Contactados", "Contatados"), "96", "+12%", true], [L("Respondieron", "Responderam"), "31", "32%", true], [L("Reuniones", "Reuniões"), "12", "+4", true]].map(([a, b, c, up]) => (
                    <div className="nos-kpi" key={a as string}><small>{a}</small><b>{b}</b><span className={up ? "nos-up" : "nos-dn"}>{c}</span></div>
                  ))}
                </div>
                <div className="nos-funnel">
                  <span className="nos-lbl">{L("Embudo de prospección", "Funil de prospecção")}</span>
                  {[[L("Encontrados", "Encontrados"), 248], [L("Contactados", "Contatados"), 96], [L("Respondieron", "Responderam"), 31], [L("Reunión", "Reunião"), 12], [L("Propuesta", "Proposta"), 7]].map(([a, n]) => (
                    <div className="nos-step" key={a as string}><span>{a}</span><div><div className="bar" style={{ width: `${((n as number) / 248) * 100}%` }} /></div><em>{n}</em></div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="nos-medida-band">
          <b>{L("Tu sistema, a tu medida", "Seu sistema, sob medida")}</b>
          <p>{L("¿Vendés productos, das turnos o manejás clientes? Elegimos juntos qué módulos sumar y lo adaptamos a cómo trabaja tu negocio.", "Vende produtos, agenda horários ou atende clientes? Escolhemos juntos quais módulos incluir e adaptamos ao jeito que o seu negócio trabalha.")}</p>
        </div>
        <div className="nos-foot">
          <a className="p" href={`${href("/")}#contacto`} onClick={() => track("cta_click", { cta: "nexa_os_demo" })}>{L("Quiero un sistema así", "Quero um sistema assim")} →</a>
          <a className="s" href={href("/")}>← {L("Volver a Nexa", "Voltar para a Nexa")}</a>
        </div>
        <p className="nos-note">{L("Vista previa con datos de ejemplo. En el sistema real los datos salen de Google, Instagram y tu propio CRM.", "Prévia com dados de exemplo. No sistema real os dados vêm do Google, do Instagram e do seu próprio CRM.")}</p>
      </div>
    </section>
  );
}
