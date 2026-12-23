/* Deputados e senadores da cidade: quem mora ou tem domicílio eleitoral aqui (com fonte), quem muda de casa e quem assume em 2027.
   Quem nasceu na cidade entra sozinho, pelos dados oficiais. Chave: casa-id do Observatório de Minas. */
const PARLAMENTARES = {
 mora: {

 },
 vai: {"federais-160758": "Eleito senador, assume em fevereiro de 2027", "estaduais-28869": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28860": "Eleita deputada federal, assume em fevereiro de 2027", "estaduais-28862": "Eleito deputado federal, assume em fevereiro de 2027", "senadores-6337": "Governador eleito, deixa o Senado em janeiro de 2027"},
 novos: [
  {"nome": "Alex Diniz", "cargo": "Senador", "partido": "PL", "votos": 0, "liga": "Valadarense, suplente de Cleitinho", "fonte": "O Olhar", "url": "https://oolhar.com.br/valadarense-alex-diniz-vai-ao-senado-com-eleicao-de-cleitinho/", "quando": "janeiro de 2027, quando Cleitinho assume o governo"},
  {"nome": "Vinícius Diniz", "cargo": "Deputado federal", "partido": "PL", "votos": 80567, "liga": "Empresário, filho do deputado Hercílio Coelho Diniz e um dos eleitos por Governador Valadares", "fonte": "O Olhar", "url": "https://oolhar.com.br/valadares-mantem-quatro-representantes-nos-legislativos-a-partir-de-2027/", "quando": "1º de fevereiro de 2027"}
 ]
};
