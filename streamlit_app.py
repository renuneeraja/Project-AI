import streamlit as st

st.title("📱 AI Mobile Sales Forecaster")
st.write("Quarterly forecast + feature importance analysis")

# Mock sliders
camera = st.slider("Camera (MP)", 48, 200, 108)
battery = st.slider("Battery (mAh)", 4000, 7000, 5000)
price = st.number_input("Price (₹)", 15000, 120000, 45000)

predicted = 500000 + (camera * 1250) + (battery * 85) - (price * 42)
st.metric("Predicted Sales", f"{int(predicted):,} units")
