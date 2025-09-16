# 🎁 Desafio do Amigo Secreto

Este projeto é uma aplicação simples de **Amigo Secreto** feita em **HTML, CSS e JavaScript puro**, sem dependências externas.  
Permite adicionar participantes, sortear pares aleatórios garantindo que ninguém tire a si mesmo e revelar os resultados de forma **privada**.

---

## 🚀 Funcionalidades

- **Adicionar participantes** digitando o nome e clicando em "Adicionar" ou pressionando **Enter**.
- **Remover participantes** clicando sobre o nome na lista.
- **Sorteio aleatório** garantindo que ninguém tire o próprio nome.
- **Revelação privada**: cada participante clica no seu nome para ver quem tirou.
- **Encerramento automático**: o sistema encerra o sorteio quando todos já tiverem visto seus resultados.

---

## 📂 Estrutura do projeto

```
/
├── index.html   # Estrutura da página
├── style.css    # Estilos visuais
└── projetoalura.js       # Lógica em JavaScript
```

---

## 🛠️ Como usar

1. **Clone este repositório**  
   ```bash
   git clone https://github.com/seu-usuario/amigo-secreto.git
   cd amigo-secreto
   ```

2. **Abra o arquivo `index.html`** em seu navegador.

3. **Adicione os nomes**:  
   - Digite o nome no campo e pressione **Enter** ou clique em **Adicionar**.
   - Para remover, clique sobre o nome na lista.

4. **Sorteie**:  
   - Clique no botão **Sortear amigo**.
   - Clique no seu nome para ver quem você tirou (somente você verá seu resultado).

5. **Fim de jogo**:  
   - Quando todos tiverem revelado seus amigos secretos, o sistema encerra automaticamente.

---

## 📸 Demonstração

*(Adicione aqui um GIF ou screenshot mostrando o funcionamento)*

---

## 💡 Lógica do sorteio

O sorteio utiliza o algoritmo **Fisher–Yates** para embaralhar os nomes e repete o processo até garantir que **nenhum participante sorteou a si mesmo**.  
Essa verificação é feita comparando cada índice do array original com o embaralhado.

---

## 📜 Licença

Este projeto está licenciado sob a **MIT License**.  
Você pode usá-lo, modificá-lo e distribuí-lo livremente, desde que mantenha a atribuição ao autor original.

---
