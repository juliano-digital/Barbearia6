# Conteúdo público temporário

`publicContent.ts` é uma fonte de demonstração isolada para permitir a construção das páginas
antes de o backend estar disponível. O nome da barbearia, endereço, telefone e horário foram
fornecidos pela proprietária. Serviços, profissionais, produtos, galerias e imagens permanecem
intencionalmente vazios: não foram fornecidos dados reais para esses cadastros.

Quando o Supabase estiver configurado, substitua `listPublicItems` e `getPublicItem` por uma
implementação de repositório Supabase, mantendo o contrato `PublicListing` e as mesmas páginas.
Não publique dados de demonstração como se fossem cadastros reais.
