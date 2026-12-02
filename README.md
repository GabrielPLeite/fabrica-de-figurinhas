# Fábrica de Figurinhas

App web (funciona no Android e no iPhone) para transformar vídeos em figurinhas do WhatsApp:

- **Animada** e **estática**: gera o arquivo WebP 512×512 no formato de figurinha do WhatsApp.
- **Com som**: gera um vídeo quadrado de até 5 s, já cortado, enquadrado e com texto, para usar em *Criar figurinha* → ícone de som → *som original* no WhatsApp.

Aceita link do TikTok (colado ou pelo menu Compartilhar no Android): o vídeo é buscado pelo serviço gratuito tikwm.com. A edição roda no próprio celular.

O codificador WebP em `lib/webp/` (usado no iPhone) vem de [@jsquash/webp](https://github.com/jamsinclair/jSquash) (Apache-2.0).
