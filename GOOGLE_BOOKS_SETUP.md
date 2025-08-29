# 🔑 Configuração da API do Google Books

## 🎯 **Por que o Google Books não está funcionando?**

A API do Google Books está retornando resultados vazios porque a chave da API não está configurada corretamente. Atualmente está usando o valor padrão `"your-google-books-api-key"`.

## 🚀 **Como Configurar a API Key do Google Books**

### **Passo 1: Acessar o Google Cloud Console**
1. Vá para [Google Cloud Console](https://console.cloud.google.com/)
2. Faça login com sua conta Google
3. Crie um novo projeto ou selecione um existente

### **Passo 2: Ativar a Google Books API**
1. No menu lateral, clique em **"APIs & Services"** → **"Library"**
2. Na barra de pesquisa, digite **"Google Books API"**
3. Clique na **Google Books API** nos resultados
4. Clique no botão **"Enable"** (Ativar)

### **Passo 3: Criar Credenciais**
1. No menu lateral, clique em **"APIs & Services"** → **"Credentials"**
2. Clique em **"Create Credentials"** → **"API Key"**
3. Uma nova chave será criada e exibida
4. **⚠️ IMPORTANTE**: Copie a chave imediatamente (ela só aparece uma vez)

### **Passo 4: Configurar Restrições (Opcional mas Recomendado)**
1. Na lista de chaves, clique na chave recém-criada
2. Em **"Application restrictions"**, selecione **"HTTP referrers"**
3. Adicione os domínios onde sua aplicação rodará:
   - `localhost:8000/*`
   - `localhost:3000/*`
   - Seu domínio de produção (ex: `seudominio.com/*`)

### **Passo 5: Atualizar o Arquivo .env**
1. No arquivo `.env` na raiz do projeto, atualize a linha:
   ```env
   GOOGLE_BOOKS_API_KEY="sua-chave-real-aqui"
   ```
2. **NÃO** inclua aspas na chave real
3. Reinicie o servidor backend após a alteração

## 🔧 **Solução Temporária (Fallback)**

Enquanto você configura a API key, implementei um sistema de fallback que:

1. **Tenta buscar no Google Books** primeiro
2. **Se falhar**, busca automaticamente na biblioteca local
3. **Converte os resultados** para o formato esperado pela interface
4. **Mostra mensagens informativas** sobre o status

## 📊 **Testando a Configuração**

### **Teste 1: Verificar se a API Key está funcionando**
```bash
curl "http://localhost:3000/api/books/search/google?q=harry+potter"
```

**Resposta esperada com API key válida:**
```json
{
  "success": true,
  "data": [
    {
      "isbn13": "9788535909555",
      "title": "Harry Potter e a Pedra Filosofal",
      "authors": ["J.K. Rowling"],
      "description": "...",
      "thumbnail": "https://..."
    }
  ]
}
```

**Resposta atual (sem API key válida):**
```json
{
  "success": true,
  "data": []
}
```

### **Teste 2: Verificar logs do backend**
No terminal onde o backend está rodando, você deve ver:
- ✅ **Com API key válida**: Resultados sendo retornados
- ❌ **Sem API key válida**: Erros de autenticação ou quota

## 🚨 **Problemas Comuns e Soluções**

### **Erro: "API key not valid"**
- Verifique se a chave foi copiada corretamente
- Certifique-se de que não há espaços extras
- Verifique se a API foi ativada no projeto

### **Erro: "Quota exceeded"**
- A API gratuita tem limite de 1000 requisições/dia
- Aguarde até o próximo dia ou crie um novo projeto

### **Erro: "API not enabled"**
- Verifique se a Google Books API está ativada no projeto
- Aguarde alguns minutos após ativar (pode levar tempo para propagar)

### **Erro: "Referrer not allowed"**
- Configure as restrições de domínio nas credenciais
- Adicione `localhost:8000/*` para desenvolvimento local

## 💡 **Alternativas se não quiser usar Google Books**

Se preferir não configurar a API do Google Books, o sistema continuará funcionando com:

1. **Busca local** na biblioteca
2. **Cadastro manual** de livros
3. **Importação** de dados existentes

## 🔍 **Verificação Final**

Após configurar a API key:

1. **Reinicie o backend**: `npm run dev`
2. **Teste a busca online** na interface
3. **Verifique os logs** no console do navegador
4. **Confirme** que resultados aparecem

## 📞 **Suporte**

Se ainda houver problemas após seguir este guia:
1. Verifique os logs do backend
2. Teste a API diretamente com curl
3. Confirme se a API key está sendo lida corretamente
4. Verifique se não há bloqueios de firewall/proxy

---

**🎉 Com a API key configurada, você terá acesso a milhões de livros do Google Books!**
