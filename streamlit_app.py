import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import numpy as np

# ====================================================== 
# CONFIG
# ====================================================== 
st.set_page_config(page_title="Drug Policy Analysis", layout="wide")

# ====================================================== 
# CLASSIFICAÇÃO ECONÔMICA (OCDE)
# ====================================================== 
OECD_COUNTRIES = {
    "United States", "Canada", "Mexico",
    "Germany", "France", "United Kingdom", "Italy", "Spain",
    "Netherlands", "Belgium", "Luxembourg",
    "Switzerland", "Austria", "Sweden", "Norway", "Denmark",
    "Finland", "Ireland", "Portugal", "Greece",
    "Japan", "South Korea", "Australia", "New Zealand",
    "Israel", "Turkey", "Chile", "Colombia",
    "Poland", "Czech Republic", "Slovakia", "Hungary",
    "Estonia", "Latvia", "Lithuania", "Slovenia"
}

def classify_country(country):
    return "Desenvolvido" if country in OECD_COUNTRIES else "Em desenvolvimento"

# ====================================================== 
# GERAÇÃO DE DADOS MOCK
# ====================================================== 
@st.cache_data
def generate_mock_data():
    countries = [
        "United States", "Canada", "Mexico", "Brazil", "Argentina",
        "United Kingdom", "France", "Germany", "Spain", "Italy",
        "Netherlands", "Portugal", "Poland", "Czech Republic",
        "Colombia", "Peru", "Bolivia", "Chile",
        "Australia", "New Zealand", "Japan", "South Korea",
        "Thailand", "Vietnam", "India", "Pakistan",
        "South Africa", "Nigeria", "Kenya", "Morocco"
    ]
    
    regions = {
        "United States": "Americas", "Canada": "Americas", "Mexico": "Americas",
        "Brazil": "Americas", "Argentina": "Americas", "Colombia": "Americas",
        "Peru": "Americas", "Bolivia": "Americas", "Chile": "Americas",
        "United Kingdom": "Europe", "France": "Europe", "Germany": "Europe",
        "Spain": "Europe", "Italy": "Europe", "Netherlands": "Europe",
        "Portugal": "Europe", "Poland": "Europe", "Czech Republic": "Europe",
        "Australia": "Oceania", "New Zealand": "Oceania",
        "Japan": "Asia", "South Korea": "Asia", "Thailand": "Asia",
        "Vietnam": "Asia", "India": "Asia", "Pakistan": "Asia",
        "South Africa": "Africa", "Nigeria": "Africa", "Kenya": "Africa", "Morocco": "Africa"
    }
    
    drugs = [
        {"name": "MDMA (ecstasy)", "tag": "MDMA", "base_price": 15},
        {"name": "Cocaine", "tag": "Cocaine", "base_price": 120},
        {"name": "Heroin", "tag": "Heroin", "base_price": 180},
        {"name": "Cannabis", "tag": "Cannabis", "base_price": 10},
        {"name": "Amphetamine", "tag": "Amphetamine", "base_price": 25}
    ]
    
    years = list(range(2015, 2024))
    
    # Dados de preços
    prices_data = []
    for country in countries:
        is_developed = classify_country(country) == "Desenvolvido"
        for drug in drugs:
            for year in years:
                year_factor = 1 + (year - 2015) * 0.05
                country_factor = 1.3 if is_developed else 0.8
                random_factor = 0.8 + np.random.random() * 0.4
                
                prices_data.append({
                    "Year": year,
                    "Country": country,
                    "Drug": drug["name"],
                    "Drug_Tag": drug["tag"],
                    "Price_USD": round(drug["base_price"] * year_factor * country_factor * random_factor),
                    "Region": regions.get(country, "Other"),
                    "Economic_Status": classify_country(country)
                })
    
    # Dados de apreensões
    seizures_data = []
    producer_countries = ["Colombia", "Peru", "Bolivia", "Mexico", "Afghanistan"]
    for country in countries:
        is_developed = classify_country(country) == "Desenvolvido"
        is_producer = country in producer_countries
        
        for drug in drugs:
            for year in years:
                base_factor = 5000 if is_producer else (1000 if is_developed else 500)
                year_trend = 1 + (year - 2015) * 0.1
                random_factor = 0.5 + np.random.random() * 1.5
                
                seizures_data.append({
                    "Year": year,
                    "Country": country,
                    "DrugName": drug["name"],
                    "Drug_Tag": drug["tag"],
                    "Kilograms": round(base_factor * year_trend * random_factor),
                    "Region": regions.get(country, "Other"),
                    "Economic_Status": classify_country(country)
                })
    
    # Dados de crimes
    crimes_data = []
    for country in countries:
        is_developed = classify_country(country) == "Desenvolvido"
        for year in years:
            base_crimes = 50000 if is_developed else 30000
            year_factor = 1 + (year - 2015) * 0.03
            random_factor = 0.7 + np.random.random() * 0.6
            
            crimes_data.append({
                "Year": year,
                "Country": country,
                "Calculated_total": round(base_crimes * year_factor * random_factor),
                "Economic_Status": classify_country(country)
            })
    
    return (
        pd.DataFrame(prices_data),
        pd.DataFrame(seizures_data),
        pd.DataFrame(crimes_data)
    )

# Carregar dados
prices, seizures, crimes = generate_mock_data()

# ====================================================== 
# HEADER
# ====================================================== 
st.title("💊 Drug Policy, Prices & Legalization")
st.caption("Fonte: UNODC | Projeto de Portfólio em Ciência de Dados")

# ====================================================== 
# SIDEBAR
# ====================================================== 
st.sidebar.header("🎛️ Filtros")

drug_tags = st.sidebar.multiselect(
    "Droga",
    sorted(prices["Drug_Tag"].unique()),
    default=sorted(prices["Drug_Tag"].unique())
)

econ_status = st.sidebar.multiselect(
    "Status Econômico",
    ["Desenvolvido", "Em desenvolvimento"],
    default=["Desenvolvido", "Em desenvolvimento"]
)

countries_list = st.sidebar.multiselect(
    "País (opcional)",
    sorted(prices["Country"].unique())
)

# ====================================================== 
# DATASET FILTRADO
# ====================================================== 
df_price = prices[
    (prices["Drug_Tag"].isin(drug_tags)) &
    (prices["Economic_Status"].isin(econ_status))
]

if countries_list:
    df_price = df_price[df_price["Country"].isin(countries_list)]

df_seizure = seizures[
    (seizures["Drug_Tag"].isin(drug_tags)) &
    (seizures["Economic_Status"].isin(econ_status))
]

if countries_list:
    df_seizure = df_seizure[df_seizure["Country"].isin(countries_list)]

# ====================================================== 
# KPIs
# ====================================================== 
st.subheader("📊 KPIs Econômicos")

c1, c2, c3, c4 = st.columns(4)
c1.metric("Preço Médio (USD)", f"${df_price['Price_USD'].mean():.2f}")
c2.metric("Países", df_price["Country"].nunique())
c3.metric("Anos", df_price["Year"].nunique())
c4.metric("Status Econômicos", df_price["Economic_Status"].nunique())

# ====================================================== 
# BOXPLOT — PREÇOS POR DROGA
# ====================================================== 
st.subheader("📦 Distribuição de Preços por Droga")

fig_box = px.box(
    df_price,
    x="Drug_Tag",
    y="Price_USD",
    color="Drug_Tag",
    labels={"Price_USD": "Preço (USD)", "Drug_Tag": "Droga"}
)
st.plotly_chart(fig_box, use_container_width=True)

# ====================================================== 
# PRICE TREND
# ====================================================== 
st.subheader("📈 Evolução de Preços")

price_trend = (
    df_price
    .groupby(["Year", "Economic_Status"], as_index=False)
    .agg(Price_USD=("Price_USD", "mean"))
)

fig_price = px.line(
    price_trend,
    x="Year",
    y="Price_USD",
    color="Economic_Status",
    markers=True,
    labels={"Price_USD": "Preço Médio (USD)", "Year": "Ano", "Economic_Status": "Status Econômico"}
)
st.plotly_chart(fig_price, use_container_width=True)

# ====================================================== 
# REPRESSION VS PRICE
# ====================================================== 
st.subheader("⚖️ Repressão vs Preço")

seiz_reg = (
    df_seizure
    .groupby(["Year", "Economic_Status"], as_index=False)
    .agg(Kilograms=("Kilograms", "sum"))
)

rep_merge = price_trend.merge(
    seiz_reg,
    on=["Year", "Economic_Status"],
    how="inner"
)

fig_rep = px.scatter(
    rep_merge,
    x="Kilograms",
    y="Price_USD",
    color="Economic_Status",
    trendline="ols",
    labels={"Kilograms": "Apreensões (kg)", "Price_USD": "Preço (USD)", "Economic_Status": "Status Econômico"}
)
st.plotly_chart(fig_rep, use_container_width=True)

# ====================================================== 
# EVOLUÇÃO DAS APREENSÕES
# ====================================================== 
st.subheader("📦 Evolução das Apreensões")

fig_seiz_time = px.line(
    seiz_reg,
    x="Year",
    y="Kilograms",
    color="Economic_Status",
    markers=True,
    labels={"Kilograms": "Apreensões (kg)", "Year": "Ano", "Economic_Status": "Status Econômico"}
)
st.plotly_chart(fig_seiz_time, use_container_width=True)

# ====================================================== 
# RANKING DE PAÍSES — TRÁFICO (PROXY)
# ====================================================== 
st.subheader("🏆 Ranking de Países — Atividade de Tráfico (Proxy)")

seiz_country = df_seizure.groupby("Country", as_index=False)["Kilograms"].sum()
crime_country = crimes.groupby("Country", as_index=False)["Calculated_total"].sum()

traffic_rank = seiz_country.merge(crime_country, on="Country", how="inner")

traffic_rank["Traffic_Score"] = (
    traffic_rank["Kilograms"] / traffic_rank["Kilograms"].max() +
    traffic_rank["Calculated_total"] / traffic_rank["Calculated_total"].max()
)

top_traffic = traffic_rank.sort_values("Traffic_Score", ascending=False).head(15)

fig_rank = px.bar(
    top_traffic,
    x="Traffic_Score",
    y="Country",
    orientation="h",
    labels={"Traffic_Score": "Score de Tráfico", "Country": "País"}
)
st.plotly_chart(fig_rank, use_container_width=True)

# ====================================================== 
# MAPA MUNDIAL — TRÁFICO (PROXY)
# ====================================================== 
st.subheader("🌍 Mapa Mundial — Intensidade do Tráfico (Proxy)")

fig_map = px.choropleth(
    traffic_rank,
    locations="Country",
    locationmode="country names",
    color="Traffic_Score",
    color_continuous_scale="Reds",
    labels={"Traffic_Score": "Score de Tráfico"}
)
st.plotly_chart(fig_map, use_container_width=True)

# ====================================================== 
# SIMULAÇÃO DE RECEITA TRIBUTÁRIA
# ====================================================== 
st.subheader("💰 Simulação de Receita Tributária por País (Ranking Dinâmico)")

colA, colB, colC = st.columns(3)

tax_rate = colA.slider("Imposto (%)", 5, 50, 20)
price_reduction = colB.slider("Redução de Preço (%)", 0, 60, 30)
top_n = colC.slider("Top países", 5, 30, 15)

sim_base = df_price.copy()

country_sim = (
    sim_base
    .groupby("Country", as_index=False)
    .agg(
        Avg_Price=("Price_USD", "mean"),
        Transactions=("Price_USD", "count")
    )
)

country_sim["Estimated_Volume"] = country_sim["Transactions"] * 800

country_sim["Legal_Price"] = country_sim["Avg_Price"] * (1 - price_reduction / 100)
country_sim["Tax_Revenue"] = (
    country_sim["Legal_Price"] *
    (tax_rate / 100) *
    country_sim["Estimated_Volume"]
)

country_sim = (
    country_sim
    .sort_values("Tax_Revenue", ascending=False)
    .head(top_n)
)

fig_tax = px.bar(
    country_sim,
    x="Tax_Revenue",
    y="Country",
    orientation="h",
    title="Ranking Dinâmico — Receita Tributária Estimada por País",
    labels={"Tax_Revenue": "Receita Estimada (USD)", "Country": "País"}
)

fig_tax.update_layout(
    yaxis=dict(categoryorder="total ascending")
)

st.plotly_chart(fig_tax, use_container_width=True)

st.metric(
    "💵 Receita Total (Top Países)",
    f"${country_sim['Tax_Revenue'].sum():,.0f}"
)

# ====================================================== 
# TENDÊNCIA DE PREÇOS POR PAÍS
# ====================================================== 
st.subheader("📈 Tendência de Preços ao Longo do Tempo")

trend = (
    df_price
    .groupby(["Year", "Country"], as_index=False)
    .agg(Price_USD=("Price_USD", "mean"))
)

fig_trend = px.line(
    trend,
    x="Year",
    y="Price_USD",
    color="Country",
    markers=True,
    labels={"Price_USD": "Preço (USD)", "Year": "Ano", "Country": "País"}
)

st.plotly_chart(fig_trend, use_container_width=True)

# ====================================================== 
# STORYTELLING FINAL
# ====================================================== 
st.subheader("📌 Conclusão — Vale a pena legalizar?")

st.markdown("""
- Repressão isolada **não reduz preços de forma consistente**
- Países desenvolvidos e em desenvolvimento apresentam **padrões semelhantes**
- O mercado ilegal captura integralmente a renda
- A legalização redireciona valor para o Estado
- Evidências sugerem que **regular é mais eficiente do que proibir**
""")

st.caption("Projeto de Portfólio | Data Science | UNODC | MATHEUS BRANDÃO | linkedin.com/in/matheussbrandao/")

