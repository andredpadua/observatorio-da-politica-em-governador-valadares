/* No seu bolso, Governador Valadares. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU e combustível na cidade.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 5,90", "detalhe": "Em dinheiro. No cartão, R$ 5,31. A linha do Pico da Ibituruna custa o dobro.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/07/17/apos-reajuste-usuarios-do-transporte-publico-de-governador-valadares-mg-passam-a-pagar-r-590-na-tarifa-de-onibus/", "periodo": "Desde 22/7/2026"},
  {"rotulo": "Ônibus para Baguari", "valor": "R$ 7", "detalhe": "Em dinheiro. No cartão, R$ 6,40. Para Chonin de Cima, R$ 11,80 em dinheiro e R$ 10,80 no cartão.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/07/19/prefeitura-de-governador-valadres-mg-atualiza-valores-das-tarifas-do-transporte-coletivo-distrital/", "periodo": "Desde 21/7/2026"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "10%", "detalhe": "Foi a regra de 2025 para quem estava em dia; quem tinha dívida teve 5%. Também houve parcelamento em até 10 vezes.", "fonte": "Conex10", "url": "https://www.conex10.com.br/post/0005211/prefeitura-de-gv-envia-guias-de-iptu", "periodo": "IPTU 2025"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,15", "detalhe": "Preço médio em 9 postos, de R$ 5,97 a R$ 6,49. O etanol sai em média por R$ 4,25.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/governador-valadares", "periodo": "17/12/2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": []
};
