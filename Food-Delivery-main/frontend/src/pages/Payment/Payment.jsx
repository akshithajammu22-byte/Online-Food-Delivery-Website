import React, { useState, useContext, useEffect } from 'react';
import './Payment.css';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Payment = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get("orderId");
    const { url } = useContext(StoreContext);
    const navigate = useNavigate();
    const [method, setMethod] = useState('card');
    const [processing, setProcessing] = useState(false);
    const [cardData, setCardData] = useState({
        number: "4444 8888 1111 1234",
        expiry: "12/28",
        cvv: "CVV",
        holder: "QUICKBITE USER"
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardData(prev => ({ ...prev, [name]: value }));
    };

    const handlePayment = async () => {
        setProcessing(true);
        // Simulate a real-world processing delay
        setTimeout(async () => {
            try {
                const response = await axios.post(url + "/api/order/verify", { success: "true", orderId });
                if (response.data.success) {
                    toast.success("Payment Successful!");
                    navigate("/myorders");
                } else {
                    toast.error("Payment Failed");
                    navigate("/");
                }
            } catch (error) {
                console.error(error);
                toast.error("Something went wrong");
            } finally {
                setProcessing(false);
            }
        }, 2000);
    };

    if (processing) {
        return (
            <div className='payment-processing'>
                <div className="loader"></div>
                <h2>Processing Payment...</h2>
                <p>Please do not refresh the page or click back.</p>
            </div>
        );
    }

    return (
        <div className='payment-page'>
            <div className="payment-container">
                <h2>Select Payment Method</h2>
                <div className="payment-options">
                    <div className={`option ${method === 'card' ? 'active' : ''}`} onClick={() => setMethod('card')}>
                        <div className="icon">💳</div>
                        <div className="info">
                            <p className="title">Credit / Debit Card</p>
                            <p className="desc">Visa, Mastercard, RuPay</p>
                        </div>
                    </div>
                    <div className={`option ${method === 'phonepe' ? 'active' : ''}`} onClick={() => setMethod('phonepe')}>
                        <div className="icon purple">🟣</div>
                        <div className="info">
                            <p className="title">PhonePe / UPI</p>
                            <p className="desc">Pay directly via UPI apps</p>
                        </div>
                    </div>
                    <div className={`option ${method === 'qr' ? 'active' : ''}`} onClick={() => setMethod('qr')}>
                        <div className="icon">📲</div>
                        <div className="info">
                            <p className="title">Scan QR Code</p>
                            <p className="desc">Scan and pay instantly</p>
                        </div>
                    </div>
                    <div className={`option ${method === 'cod' ? 'active' : ''}`} onClick={() => setMethod('cod')}>
                        <div className="icon green">💵</div>
                        <div className="info">
                            <p className="title">Cash on Delivery</p>
                            <p className="desc">Pay at your doorstep</p>
                        </div>
                    </div>
                </div>

                {method === 'card' && (
                    <div className="card-form animate-fade-in">
                        <div className="virtual-card">
                            <p className="chip">::::</p>
                            <p className="number">{cardData.number || "**** **** **** ****"}</p>
                            <div className="bottom">
                                <p className="holder">{cardData.holder || "YOUR NAME"}</p>
                                <p className="expiry">{cardData.expiry || "MM/YY"}</p>
                            </div>
                        </div>
                        <input 
                            type="text" 
                            name="number"
                            placeholder="Card Number" 
                            value={cardData.number} 
                            onChange={handleInputChange} 
                        />
                        <input 
                            type="text" 
                            name="holder"
                            placeholder="Card Holder Name" 
                            value={cardData.holder} 
                            onChange={handleInputChange} 
                        />
                        <div className="row">
                            <input 
                                type="text" 
                                name="expiry"
                                placeholder="MM/YY" 
                                value={cardData.expiry} 
                                onChange={handleInputChange} 
                            />
                            <input 
                                type="text" 
                                name="cvv"
                                placeholder="CVV" 
                                value={cardData.cvv} 
                                onChange={handleInputChange} 
                            />
                        </div>
                    </div>
                )}

                {method === 'qr' && (
                    <div className="qr-section animate-fade-in">
                        <div className="mock-qr">
                             {/* Simplified QR Placeholder */}
                             <div className="qr-box">
                                <div className="qr-inner">
                                    <span>SCAN TO PAY</span>
                                </div>
                             </div>
                        </div>
                        <p>Open any UPI app to scan and pay</p>
                    </div>
                )}

                {method === 'phonepe' && (
                    <div className="upi-section animate-fade-in">
                        <div className="phonepe-brand">PhonePe</div>
                        <input type="text" placeholder="Enter UPI ID" defaultValue="user@ybl" />
                        <p>A request will be sent to your PhonePe app</p>
                    </div>
                )}

                {method === 'cod' && (
                    <div className="cod-section animate-fade-in">
                        <div className="cod-info">
                            <p>Cash on Delivery is available for this order.</p>
                            <p>Please keep the exact change ready or pay via UPI to the delivery partner.</p>
                        </div>
                    </div>
                )}

                <button className="pay-btn" onClick={handlePayment}>
                    PROCEED & PAY
                </button>
            </div>
        </div>
    );
};

export default Payment;
