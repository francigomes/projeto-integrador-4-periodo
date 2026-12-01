/* =========================================================
   ERP Granja · CONFIGURAÇÃO (versão de demonstração)
   ---------------------------------------------------------
   Tudo funciona no navegador, com dados fictícios e os 3 logins
   de demonstração (admin, granja e coleta · senha demo123).
   Os dados ficam só no navegador (localStorage).
   ========================================================= */
window.CONFIG = {

    /* 1. Sem servidor: vazio = demonstração no navegador */
    API_URL: '',

    /* 2. Nome que aparece nas telas e nas folhas impressas */
    EMPRESA: 'ERP Granja',
    SITIO: 'Sítio Recanto Verde',

    /* 3. Horas que o login fica válido sem precisar entrar de novo */
    HORAS_SESSAO: 8,

    /* 4. Fica desligado nesta versão */
    DEMO_ONLINE: false,
    VERSAO_DEMO: ''
};
