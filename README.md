# 💊 Drug Policy Analysis Dashboard

Dashboard interativo para análise de políticas de drogas, preços e legalização baseado em dados do UNODC.

## 🚀 Deploy no Streamlit Cloud

### Passo 1: Criar repositório no GitHub
1. Crie um novo repositório no GitHub
2. Faça upload dos arquivos:
   - `streamlit_app.py`
   - `requirements.txt`
   - `README.md`

### Passo 2: Deploy no Streamlit Cloud
1. Acesse [share.streamlit.io](https://share.streamlit.io)
2. Faça login com sua conta GitHub
3. Clique em "New app"
4. Selecione o repositório criado
5. Defina:
   - **Main file path**: `streamlit_app.py`
   - **Python version**: 3.9+
6. Clique em "Deploy!"

## 📊 Funcionalidades

- **KPIs Econômicos**: Preço médio, países, anos e status econômicos
- **Filtros Interativos**: Drogas, status econômico e países
- **Visualizações**:
  - Distribuição de preços por droga
  - Evolução temporal de preços
  - Correlação repressão vs preço
  - Tendência de apreensões
  - Ranking de países por tráfico
  - Mapa mundial de intensidade
  - Simulador de receita tributária
  - Tendências por país

## 🔧 Executar Localmente

```bash
# Instalar dependências
pip install -r requirements.txt

# Executar aplicação
streamlit run streamlit_app.py
```

## 📝 Dados

Os dados são gerados automaticamente (mock data) simulando padrões realistas da UNODC:
- **30 países** de todas as regiões
- **5 drogas principais** (MDMA, Cocaína, Heroína, Cannabis, Anfetamina)
- **9 anos** de histórico (2015-2023)
- Classificação OCDE para países desenvolvidos

## 🎯 Objetivo

Demonstrar através de análise de dados que:
- Repressão isolada não reduz preços consistentemente
- Países desenvolvidos e em desenvolvimento apresentam padrões semelhantes
- A legalização pode redirecionar recursos do mercado ilegal para o Estado

## 📄 Licença

Projeto de portfólio educacional baseado em dados públicos do UNODC.
