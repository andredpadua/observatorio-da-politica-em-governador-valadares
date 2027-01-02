/* No seu bolso, Governador Valadares. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, água, IPTU e combustível na cidade.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 5,90", "detalhe": "Em dinheiro. No cartão, R$ 5,31. A linha do Pico da Ibituruna custa o dobro.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/07/17/apos-reajuste-usuarios-do-transporte-publico-de-governador-valadares-mg-passam-a-pagar-r-590-na-tarifa-de-onibus/", "periodo": "Desde 22/7/2026"},
  {"rotulo": "Ônibus para Baguari", "valor": "R$ 7", "detalhe": "Em dinheiro. No cartão, R$ 6,40. Para Chonin de Cima, R$ 11,80 em dinheiro e R$ 10,80 no cartão.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/07/19/prefeitura-de-governador-valadres-mg-atualiza-valores-das-tarifas-do-transporte-coletivo-distrital/", "periodo": "Desde 21/7/2026"},
  {"rotulo": "Taxa fixa de água e esgoto", "valor": "R$ 24,93", "detalhe": "Cobrança mensal residencial, antes do consumo. Cada metro cúbico custa de R$ 1,79, na primeira faixa, a R$ 10,37, acima de 40 mil litros. A tarifa social dá 50% de desconto.", "fonte": "Águas de Valadares", "url": "https://www.aguasdevaladares.com.br/legislacao-e-tarifas/", "periodo": "Tabela de 2026"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "10%", "detalhe": "Foi a regra de 2025 para quem estava em dia; quem tinha dívida teve 5%. Também houve parcelamento em até 10 vezes.", "fonte": "Conex10", "url": "https://www.conex10.com.br/post/0005211/prefeitura-de-gv-envia-guias-de-iptu", "periodo": "IPTU 2025"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,09", "detalhe": "Preço médio em 14 postos, de R$ 5,94 a R$ 6,49. O etanol sai em média por R$ 4,29.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/governador-valadares", "periodo": "23 a 25/12/2026"}
 ],
 "agenda": [
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-02-01", "rotulo": "1 fev 2027", "evento": "ICMS da gasolina sobe de R$ 1,57 para R$ 1,64 por litro. O desconto do imposto federal acaba na véspera, se não for prorrogado.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/economia/2026/12/31/gasolina-perde-10-centavos-de-desconto-no-imposto-nesta-sexta-mas-a-alta-maior-pode-vir"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Combustível", "titulo": "Gasolina perde parte do desconto de imposto federal", "resumo": "O desconto caiu de R$ 0,89 para R$ 0,79 por litro em 1º de janeiro e vale até o dia 31. O etanol segue sem PIS e Cofins no período.", "angulo": "Se os postos repassarem tudo, o litro da gasolina comum sobe perto de 7 centavos.", "fonte": "O Tempo", "url": "https://www.otempo.com.br/economia/2026/12/31/gasolina-perde-10-centavos-de-desconto-no-imposto-nesta-sexta-mas-a-alta-maior-pode-vir", "data": "2026-12-31"},
  {"tag": "Tarifas", "titulo": "Tarifa social da água chega a mais 2.520 famílias em 2027", "resumo": "O desconto é de 50% nas contas de água e esgoto. Vale para quem está no CadÚnico, com renda de até meio salário mínimo por pessoa e um único imóvel, só residencial.", "angulo": "A inclusão é automática para quem já aparece no sistema da empresa. Os outros precisam estar com o CadÚnico em dia e a conta no próprio nome.", "fonte": "Diário do Rio Doce", "url": "https://drd.com.br/aguas-de-valadares-anuncia-ampliacao-da-tarifa-social-para-2-520-novas-familias/", "data": "2026-11-23"}
 ]
};
