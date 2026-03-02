import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import ApiPractice from "./ApiPractice";

const styles = {
page: {
	fontFamily: "Arial, sans-serif",
	backgroundColor: "#e3f2fd",
	height: "100vh",
	width: "100vw",
	boxSizing: "border-box",
	padding: "20px",
	display: "flex",
	flexDirection: "column",
	alignItems: "center",
	justifyContent: "flex-start",
	margin: 0,
		color: "#213547",
},
nav: {
	backgroundColor: "#0d47a1",
	padding: "15px",
	borderRadius: "8px",
	marginBottom: "20px",
	width: "100%",
	maxWidth: "1100px",
},
navLink: {
color: "white",
textDecoration: "none",
marginRight: "20px",
fontWeight: "bold",
},
card: {
	backgroundColor: "white",
	padding: "20px",
	borderRadius: "10px",
	boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
	maxWidth: "720px",
	width: "100%",
	margin: "0 auto",
		color: "#213547",
},
input: {
width: "100%",
padding: "8px",
marginTop: "5px",
marginBottom: "15px",
borderRadius: "5px",
border: "1px solid #90caf9",
},
buttonPrimary: {
backgroundColor: "#1976d2",
color: "white",
padding: "10px 15px",
border: "none",
borderRadius: "5px",
cursor: "pointer",
marginRight: "10px",
},
buttonSecondary: {
backgroundColor: "white",
color: "#1976d2",
padding: "10px 15px",
border: "2px solid #1976d2",
borderRadius: "5px",
cursor: "pointer",
},
title: {
color: "#0d47a1",
},
};

function Layout() {
return (
<div style={styles.page}>
<nav style={styles.nav}>
<Link to="/" style={styles.navLink}>
Home
</Link>
<Link to="/price-checker" style={styles.navLink}>
Price Checker
</Link>
<Link to="/api-practice" style={styles.navLink}>
API Practice
</Link>
</nav>
<Outlet />
</div>
);
}

function HomePage() {
useEffect(() => {
document.title = "Home";
}, []);

return (
  <div style={{ ...styles.card, maxWidth: 800 }}>
    <h1 style={{ ...styles.title, fontSize: 36, marginBottom: 24, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 700 }}>Home Page</h1>
    
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ padding: 16, backgroundColor: "#e1f5fe", borderLeft: "4px solid #0d47a1", borderRadius: 4 }}>
        <h3 style={{ margin: "0 0 8px 0", color: "#0d47a1", fontSize: 18, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 600 }}>Conditional Rendering</h3>
        <p style={{ margin: 0, color: "#1a237e", fontSize: 14, lineHeight: 1.6, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
          Conditional rendering allows components or elements to render based on certain conditions using if statements or ternary operators.
        </p>
      </div>
      
      <div style={{ padding: 16, backgroundColor: "#f3e5f5", borderLeft: "4px solid #7b1fa2", borderRadius: 4 }}>
        <h3 style={{ margin: "0 0 8px 0", color: "#7b1fa2", fontSize: 18, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 600 }}>useEffect Hook</h3>
        <p style={{ margin: 0, color: "#4a148c", fontSize: 14, lineHeight: 1.6, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
          useEffect is a React Hook used to perform side effects in functional components such as updating the document title.
        </p>
      </div>
      
      <div style={{ padding: 16, backgroundColor: "#e8f5e9", borderLeft: "4px solid #1b5e20", borderRadius: 4 }}>
        <h3 style={{ margin: "0 0 8px 0", color: "#1b5e20", fontSize: 18, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 600 }}>Routing Components</h3>
        <p style={{ margin: 0, color: "#33691e", fontSize: 14, lineHeight: 1.6, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
          BrowserRouter enables routing. Routes and Route define paths. Link is used for navigation between pages.
        </p>
      </div>
    </div>
  </div>
);
}

function ProductDetails({ onCalculate }) {
const [productName, setProductName] = useState("");
const [quantity, setQuantity] = useState("");
const [unitPrice, setUnitPrice] = useState("");

const handleCalculate = () => {
const total = Number(quantity) * Number(unitPrice);
onCalculate({
productName,
quantity,
unitPrice,
total,
});
};

const handleReset = () => {
setProductName("");
setQuantity("");
setUnitPrice("");
onCalculate(null);
};

return (
	<div style={{ ...styles.card, backgroundColor: "#ffffff", border: "2px solid #90caf9" }}>
		<h2 style={{ ...styles.title, fontSize: 24, marginBottom: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontWeight: 600 }}>Product Details</h2>

		<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
			<div style={{ display: "flex", flexDirection: "column", padding: 12, backgroundColor: "#e3f2fd", borderRadius: 6 }}>
				<label style={{ marginBottom: 8, fontWeight: 600, color: "#0d47a1", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Product Name:</label>
				<input
					type="text"
					value={productName}
					onChange={(e) => setProductName(e.target.value)}
					style={{ ...styles.input, boxSizing: "border-box", backgroundColor: "#ffffff", border: "1px solid #64b5f6", color: "#000000", fontSize: 14 }}
				/>
			</div>

			<div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
				<div style={{ flex: "1 1 160px", minWidth: 120, display: "flex", flexDirection: "column", padding: 12, backgroundColor: "#e8f5e9", borderRadius: 6 }}>
					<label style={{ marginBottom: 8, fontWeight: 600, color: "#1b5e20", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Quantity:</label>
					<input
						type="number"
						value={quantity}
						onChange={(e) => setQuantity(e.target.value)}
						style={{ ...styles.input, boxSizing: "border-box", backgroundColor: "#ffffff", border: "1px solid #81c784", color: "#000000", fontSize: 14 }}
					/>
				</div>
				<div style={{ flex: "1 1 160px", minWidth: 120, display: "flex", flexDirection: "column", padding: 12, backgroundColor: "#fce4ec", borderRadius: 6 }}>
					<label style={{ marginBottom: 8, fontWeight: 600, color: "#880e4f", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Unit Price:</label>
					<input
						type="number"
						value={unitPrice}
						onChange={(e) => setUnitPrice(e.target.value)}
						style={{ ...styles.input, boxSizing: "border-box", backgroundColor: "#ffffff", border: "1px solid #f48fb1", color: "#000000", fontSize: 14 }}
					/>
				</div>
			</div>

			<div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
				<button onClick={handleCalculate} style={{ ...styles.buttonPrimary, flex: "1 1 140px", minWidth: 120, backgroundColor: "#0d47a1" }}>
					Calculate
				</button>
				<button onClick={handleReset} style={{ ...styles.buttonSecondary, flex: "1 1 140px", minWidth: 120, backgroundColor: "#bbdefb", color: "#0d47a1" }}>
					Reset
				</button>
			</div>
		</div>
	</div>
);
}

function BillingDetails({ data }) {
if (!data) return null;

return (
<div style={{ ...styles.card, marginTop: "20px", backgroundColor: "#f0f8ff", border: "2px solid #64b5f6" }}>
<h2 style={{ ...styles.title, fontSize: 24, marginBottom: 16, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>Billing Details</h2>
<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
<div style={{ padding: 12, backgroundColor: "#e3f2fd", borderLeft: "4px solid #0d47a1", borderRadius: 4 }}>
<p style={{ margin: 0, fontSize: 14, color: "#1a237e", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}><strong>Product Name:</strong> {data.productName}</p>
</div>
<div style={{ padding: 12, backgroundColor: "#e8f5e9", borderLeft: "4px solid #1b5e20", borderRadius: 4 }}>
<p style={{ margin: 0, fontSize: 14, color: "#1b5e20", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}><strong>Quantity:</strong> {data.quantity}</p>
</div>
<div style={{ padding: 12, backgroundColor: "#fce4ec", borderLeft: "4px solid #880e4f", borderRadius: 4 }}>
<p style={{ margin: 0, fontSize: 14, color: "#880e4f", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}><strong>Unit Price:</strong> ₱{data.unitPrice}</p>
</div>
<div style={{ padding: 16, backgroundColor: "#fff3e0", borderLeft: "4px solid #e65100", borderRadius: 4, marginTop: 8 }}>
<h3 style={{ margin: 0, color: "#e65100", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", fontSize: 18, fontWeight: 700 }}>
Total Price: ₱{data.total}
</h3>
</div>
</div>
</div>
);
}

function PriceChecker() {
const [billingData, setBillingData] = useState(null);

useEffect(() => {
	document.title = "Price Checker";
}, []);

return (
<div>
<h1 style={styles.title}>Price Checker</h1>
<ProductDetails onCalculate={setBillingData} />
{billingData && <BillingDetails data={billingData} />}
</div>
);
}

export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Layout />}>
<Route index element={<HomePage />} />
	<Route path="price-checker" element={<PriceChecker />} />
	<Route path="api-practice" element={<ApiPractice />} />
</Route>
</Routes>
</BrowserRouter>
);
}