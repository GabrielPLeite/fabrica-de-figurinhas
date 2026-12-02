# Fábrica de Figurinhas

Abra no celular: https://gabrielpleite.github.io/fabrica-de-figurinhas/

App web (funciona no Android e no iPhone) para transformar vídeos em figurinhas do WhatsApp:

- **Animada** e **estática**: gera o arquivo WebP 512×512 no formato de figurinha do WhatsApp.
- **Com som**: gera um vídeo quadrado de até 5 s, já cortado, enquadrado e com texto, para usar em *Criar figurinha* → ícone de som → *som original* no WhatsApp.

Aceita link do TikTok (colado ou pelo menu Compartilhar no Android): o vídeo é buscado pelo serviço gratuito tikwm.com. A edição roda no próprio celular.

O vídeo com som é montado com WebCodecs em MP4 padrão (H.264 + AAC) usando o [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) em `lib/mp4/` (MIT); em navegadores sem WebCodecs, ele é gravado em tempo real.

**Figurinha com som no WhatsApp:** salve o vídeo e use *Criar figurinha* → ícone de som → *som original*. A criação está sendo liberada aos poucos pelo WhatsApp; se o ícone de som não aparecer, a conta ainda não recebeu o recurso.

O codificador WebP em `lib/webp/` (usado no iPhone) vem de [@jsquash/webp](https://github.com/jamsinclair/jSquash) (Apache-2.0).
