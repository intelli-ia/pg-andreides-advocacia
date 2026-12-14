# Andreides Advocacia: site institucional

Página única em Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion, na mesma linha do site da R&S (construtora):
entradas suaves, filetes que se desenham, imagens descobertas como cortina e um leve deslocamento das fotos de fundo.
Tudo respeita a opção "reduzir movimento" do aparelho.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run typecheck
```

Identidade: `#142B3B` · `#B99A55` · `#EAE6DC` · Playfair Display (títulos) · Poppins (texto).

## Antes de publicar

Quase tudo se resolve em [`src/lib/config.ts`](src/lib/config.ts).

| Pendência | Onde |
| --- | --- |
| Testar o WhatsApp (79) 92140-3616 e confirmar que é o canal oficial | `WHATSAPP_PHONE` |
| Foto real do escritório (.webp), se houver. Hoje há uma imagem ilustrativa ao lado dos três passos | `PHOTOS.office` |
| Conferir com o cliente: a logo enviada traz "JURIDICA" sem acento | `public/marca/` |
| Endereço, horários e mapa (vazios não aparecem) | `ADDRESS`, `OPENING_HOURS`, `MAP_URL` |
| Confirmar quais "Outras áreas" entram (hoje estão as seis) | `AREAS.other` em `src/lib/content.ts` |
| Confirmar a orientação sobre documentos e agendamento (passo 1) | `PROCESS.steps` |
| Formação e trajetória do Marcos, se quiser incluir | `ABOUT` |
| GTM, se houver | `GTM_ID` |

A meta descrição já inclui a frase "Atendimento via WhatsApp."

## Estrutura

- `src/lib/content.ts`: a copy (alterar somente com aprovação).
- `src/components/sections/`: as cinco dobras do documento + rodapé.
- `src/app/layout.tsx`: título, descrição, canonical, compartilhamento e dados estruturados.
- `public/marca/`: logo oficial (brasão e versão completa), pintada pela cor do texto em `Emblem.tsx`.
- `public/og.jpg`: imagem de compartilhamento.
- `public/fotos/`: imagens ambiente do Unsplash (licença livre). São ilustrativas, não são do escritório.

Textos que não estavam no documento: rótulos do menu, a mensagem do WhatsApp, as legendas dos espaços de foto
(somem quando as fotos entram), "Pular para o conteúdo" e a linha de © no rodapé.
