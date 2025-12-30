import streamlit as st
import pandas as pd
from st_aggrid import AgGrid, GridOptionsBuilder

data = {
    'Product': ['Apple', 'Orange', 'Apple', 'Orange', 'Grape'],
    'Region': ['East', 'East', 'West', 'West', 'East'],
    'Sales': [100, 150, 120, 180, 90]
}
df = pd.DataFrame(data)

st.header("Interactive AG Grid Pivot Table")

gb = GridOptionsBuilder.from_dataframe(df)
gb.configure_column("Product", rowGroup=True)
gb.configure_column("Region", pivot=True)
gb.configure_column("Sales", aggFunc="sum")
gb.configure_grid_options(pivotMode=True)
gridOptions = gb.build()

AgGrid(df, gridOptions=gridOptions)