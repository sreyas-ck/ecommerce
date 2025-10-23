import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Navbar, Nav, Badge, Modal, ListGroup, Form, InputGroup } from 'react-bootstrap';

function Sample() {
  const [products] = useState([
    // Electronics - Computers (8 products)
    { id: 1, name: 'MacBook Pro', price: 89999, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', category: 'Electronics', subCategory: 'Computers', description: 'Powerful laptop for professionals' },
    { id: 2, name: 'Dell XPS 15', price: 75999, image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400', category: 'Electronics', subCategory: 'Computers', description: 'Premium Windows laptop' },
    { id: 3, name: 'Gaming PC', price: 125999, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400', category: 'Electronics', subCategory: 'Computers', description: 'High-performance gaming rig' },
    { id: 4, name: 'iPad Pro', price: 71999, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', category: 'Electronics', subCategory: 'Computers', description: 'Professional tablet' },
    { id: 5, name: 'Microsoft Surface', price: 64999, image: 'https://images.unsplash.com/photo-1516389573391-5620a0263801?w=400', category: 'Electronics', subCategory: 'Computers', description: '2-in-1 laptop tablet' },
    { id: 6, name: 'iMac 24"', price: 134999, image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400', category: 'Electronics', subCategory: 'Computers', description: 'All-in-one desktop' },
    { id: 7, name: 'Chromebook', price: 28999, image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400', category: 'Electronics', subCategory: 'Computers', description: 'Affordable laptop' },
    { id: 8, name: 'Mini PC', price: 24999, image: 'https://images.unsplash.com/photo-1555680206-5f24f03f5929?w=400', category: 'Electronics', subCategory: 'Computers', description: 'Compact desktop computer' },

    // Electronics - Mobile & Tablets (10 products)
    { id: 9, name: 'iPhone 15 Pro', price: 129999, image: 'https://images.unsplash.com/photo-1592286927505-e0f1d5d62c53?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Latest Apple flagship' },
    { id: 10, name: 'Samsung Galaxy S24', price: 89999, image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Android flagship phone' },
    { id: 11, name: 'Google Pixel 8', price: 74999, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Pure Android experience' },
    { id: 12, name: 'OnePlus 12', price: 64999, image: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Flagship killer phone' },
    { id: 13, name: 'iPhone SE', price: 43999, image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Budget iPhone' },
    { id: 14, name: 'Samsung Tab S9', price: 54999, image: 'https://images.unsplash.com/photo-1585789575657-f2ad3e958a83?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Premium Android tablet' },
    { id: 15, name: 'Xiaomi Redmi Note', price: 18999, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Budget smartphone' },
    { id: 16, name: 'Nothing Phone 2', price: 44999, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Unique design phone' },
    { id: 17, name: 'Oppo Find X6', price: 69999, image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Camera-focused phone' },
    { id: 18, name: 'Vivo X90 Pro', price: 79999, image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400', category: 'Electronics', subCategory: 'Mobile & Tablets', description: 'Photography smartphone' },

    // Electronics - Audio (12 products)
    { id: 19, name: 'AirPods Pro', price: 24999, image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Wireless earbuds' },
    { id: 20, name: 'Sony WH-1000XM5', price: 29999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Premium noise-cancelling' },
    { id: 21, name: 'Bose QuietComfort', price: 27999, image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Comfort headphones' },
    { id: 22, name: 'JBL Flip 6', price: 9999, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Portable speaker' },
    { id: 23, name: 'Marshall Bluetooth', price: 12999, image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Vintage style speaker' },
    { id: 24, name: 'Beats Studio Buds', price: 14999, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', category: 'Electronics', subCategory: 'Audio', description: 'True wireless earbuds' },
    { id: 25, name: 'Sennheiser HD 660', price: 49999, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Audiophile headphones' },
    { id: 26, name: 'Samsung Galaxy Buds', price: 11999, image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Android earbuds' },
    { id: 27, name: 'Soundbar System', price: 34999, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Home theater sound' },
    { id: 28, name: 'Studio Monitor', price: 24999, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Professional speakers' },
    { id: 29, name: 'Gaming Headset', price: 7999, image: 'https://images.unsplash.com/photo-1612858693688-4d58e2a34e2d?w=400', category: 'Electronics', subCategory: 'Audio', description: 'RGB gaming audio' },
    { id: 30, name: 'Vinyl Record Player', price: 19999, image: 'https://images.unsplash.com/photo-1603558280332-4d5216c83de5?w=400', category: 'Electronics', subCategory: 'Audio', description: 'Retro turntable' },

    // Fashion - T-Shirts (10 products)
    { id: 31, name: 'Plain White Tee', price: 499, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Classic cotton tee' },
    { id: 32, name: 'Black V-Neck', price: 599, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Slim fit v-neck' },
    { id: 33, name: 'Graphic Tee', price: 799, image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Trendy print design' },
    { id: 34, name: 'Polo Shirt', price: 1299, image: 'https://images.unsplash.com/photo-1628260412297-a3377e45006f?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Casual polo style' },
    { id: 35, name: 'Henley Tee', price: 899, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Button neck tee' },
    { id: 36, name: 'Striped T-Shirt', price: 699, image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Navy stripe pattern' },
    { id: 37, name: 'Long Sleeve Tee', price: 899, image: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Full sleeve cotton' },
    { id: 38, name: 'Oversized Tee', price: 999, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Relaxed fit style' },
    { id: 39, name: 'Pocket T-Shirt', price: 649, image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Chest pocket design' },
    { id: 40, name: 'Raglan Tee', price: 749, image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400', category: 'Fashion', subCategory: 'T-Shirts', description: 'Baseball style sleeves' },

    // Fashion - Jeans (8 products)
    { id: 41, name: 'Slim Fit Jeans', price: 2499, image: 'https://images.unsplash.com/photo-1542272454315-7f6fabf13b8e?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Dark wash denim' },
    { id: 42, name: 'Ripped Jeans', price: 2799, image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Distressed style' },
    { id: 43, name: 'Straight Leg Jeans', price: 2199, image: 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Classic fit denim' },
    { id: 44, name: 'Skinny Jeans', price: 2399, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Tight fit style' },
    { id: 45, name: 'Bootcut Jeans', price: 2599, image: 'https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Flared bottom' },
    { id: 46, name: 'Black Jeans', price: 2299, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'All black denim' },
    { id: 47, name: 'Light Wash Jeans', price: 2099, image: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Faded blue wash' },
    { id: 48, name: 'Jogger Jeans', price: 2699, image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400', category: 'Fashion', subCategory: 'Jeans', description: 'Athletic fit denim' },

    // Fashion - Shirts (10 products)
    { id: 49, name: 'Formal White Shirt', price: 1499, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Business formal' },
    { id: 50, name: 'Checked Shirt', price: 1299, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Plaid pattern casual' },
    { id: 51, name: 'Denim Shirt', price: 1799, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Rugged denim style' },
    { id: 52, name: 'Linen Shirt', price: 1899, image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Breathable summer' },
    { id: 53, name: 'Flannel Shirt', price: 1599, image: 'https://images.unsplash.com/photo-1598032895397-b9cdee8c374c?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Warm winter shirt' },
    { id: 54, name: 'Oxford Shirt', price: 1699, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Smart casual oxford' },
    { id: 55, name: 'Hawaiian Shirt', price: 1399, image: 'https://images.unsplash.com/photo-1622519407650-3df9883f76c5?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Tropical print' },
    { id: 56, name: 'Polo Shirt', price: 1199, image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Classic polo' },
    { id: 57, name: 'Chambray Shirt', price: 1749, image: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Lightweight denim look' },
    { id: 58, name: 'Striped Shirt', price: 1449, image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400', category: 'Fashion', subCategory: 'Shirts', description: 'Vertical stripe design' },

    // Fashion - Pants & Trousers (8 products)
    { id: 59, name: 'Chino Pants', price: 1999, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Classic khaki chinos' },
    { id: 60, name: 'Cargo Pants', price: 2199, image: 'https://images.unsplash.com/photo-1624378515195-6bbdb73dac3e?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Multi-pocket utility' },
    { id: 61, name: 'Dress Pants', price: 2499, image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Formal trousers' },
    { id: 62, name: 'Track Pants', price: 1299, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Athletic joggers' },
    { id: 63, name: 'Corduroy Pants', price: 2299, image: 'https://images.unsplash.com/photo-1624378441864-6eda7eac51cb?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Textured fabric' },
    { id: 64, name: 'Sweatpants', price: 1499, image: 'https://images.unsplash.com/photo-1514866726862-0f081731e0ce?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Comfy loungewear' },
    { id: 65, name: 'Linen Trousers', price: 2099, image: 'https://images.unsplash.com/photo-1624378441864-6eda7eac51cb?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Summer breathable' },
    { id: 66, name: 'Jogger Pants', price: 1799, image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400', category: 'Fashion', subCategory: 'Pants & Trousers', description: 'Tapered fit joggers' },

    // Fashion - Sleepwear (6 products)
    { id: 67, name: 'Cotton Pajama Set', price: 1299, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Comfortable night suit' },
    { id: 68, name: 'Silk Nightgown', price: 2499, image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Luxury sleepwear' },
    { id: 69, name: 'Shorts & Tee Set', price: 999, image: 'https://images.unsplash.com/photo-1609873814058-a8928924184a?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Summer sleep set' },
    { id: 70, name: 'Flannel Pajamas', price: 1599, image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Warm winter PJs' },
    { id: 71, name: 'Sleep Robe', price: 1799, image: 'https://images.unsplash.com/photo-1578996635332-7c00283ba584?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Cozy bathrobe' },
    { id: 72, name: 'Lounge Set', price: 1899, image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400', category: 'Fashion', subCategory: 'Sleepwear', description: 'Relaxed home wear' },

    // Gadgets - Smart Home (10 products)
    { id: 73, name: 'Smart Doorbell', price: 12999, image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Video doorbell camera' },
    { id: 74, name: 'Smart Thermostat', price: 8999, image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'WiFi temperature control' },
    { id: 75, name: 'Smart Lock', price: 15999, image: 'https://images.unsplash.com/photo-1558002038-bb4237b50988?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Keyless entry system' },
    { id: 76, name: 'Security Camera', price: 7999, image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Indoor/outdoor camera' },
    { id: 77, name: 'Smart Bulbs Pack', price: 2999, image: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'RGB LED bulbs 4-pack' },
    { id: 78, name: 'Smart Plug 4-Pack', price: 1999, image: 'https://images.unsplash.com/photo-1601524909162-ae8725290836?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'WiFi outlet control' },
    { id: 79, name: 'Smart Switch', price: 3499, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Voice control switch' },
    { id: 80, name: 'Smart Sensor', price: 2499, image: 'https://images.unsplash.com/photo-1558089687-e1d37ffc2f98?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Motion detector' },
    { id: 81, name: 'Smart Garage Door', price: 19999, image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Automated garage opener' },
    { id: 82, name: 'Smart Smoke Detector', price: 6999, image: 'https://images.unsplash.com/photo-1566888596782-c7f41cc184c5?w=400', category: 'Gadgets', subCategory: 'Smart Home', description: 'Fire safety device' },

    // Gadgets - Wearables (8 products)
    { id: 83, name: 'Apple Watch Ultra', price: 89999, image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Premium smartwatch' },
    { id: 84, name: 'Fitbit Charge', price: 14999, image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Fitness tracker band' },
    { id: 85, name: 'Samsung Galaxy Watch', price: 29999, image: 'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Android smartwatch' },
    { id: 86, name: 'Oura Ring', price: 34999, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Sleep tracking ring' },
    { id: 87, name: 'Garmin Forerunner', price: 24999, image: 'https://images.unsplash.com/photo-1614016155751-76e2055bccf0?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Running GPS watch' },
    { id: 88, name: 'Whoop Band', price: 27999, image: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Performance tracker' },
    { id: 89, name: 'Smart Glasses', price: 19999, image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'AR smart eyewear' },
    { id: 90, name: 'Fitness Band', price: 4999, image: 'https://images.unsplash.com/photo-1593096000356-1c9b12ae1e86?w=400', category: 'Gadgets', subCategory: 'Wearables', description: 'Budget activity tracker' },

    // Sports - Fitness Equipment (10 products)
    { id: 91, name: 'Adjustable Dumbbells', price: 15999, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: '2.5kg to 25kg set' },
    { id: 92, name: 'Yoga Mat Premium', price: 2499, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Non-slip 6mm mat' },
    { id: 93, name: 'Resistance Bands Set', price: 1299, image: 'https://images.unsplash.com/photo-1598289431439-9c2f86c3cdc3?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: '5 resistance levels' },
    { id: 94, name: 'Kettlebell Set', price: 8999, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Cast iron weights' },
    { id: 95, name: 'Pull-Up Bar', price: 2999, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Doorway chin-up bar' },
    { id: 96, name: 'Ab Roller Wheel', price: 899, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Core workout tool' },
    { id: 97, name: 'Jump Rope', price: 499, image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Speed skipping rope' },
    { id: 98, name: 'Foam Roller', price: 1499, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Muscle recovery roller' },
    { id: 99, name: 'Medicine Ball', price: 3499, image: 'https://images.unsplash.com/photo-1583454122793-56154c48116e?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: '10kg weighted ball' },
    { id: 100, name: 'Exercise Bike', price: 24999, image: 'https://images.unsplash.com/photo-1590239926044-67d019c2d0a8?w=400', category: 'Sports', subCategory: 'Fitness Equipment', description: 'Indoor cycling bike' },

    // Sports - Outdoor Sports (8 products)
    { id: 101, name: 'Tennis Racket Pro', price: 8999, image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Professional racket' },
    { id: 102, name: 'Basketball Official', price: 2499, image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Size 7 basketball' },
    { id: 103, name: 'Football FIFA', price: 1999, image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Official match ball' },
    { id: 104, name: 'Cricket Bat Pro', price: 7999, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'English willow bat' },
    { id: 105, name: 'Badminton Set', price: 3999, image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: '2 rackets & shuttles' },
    { id: 106, name: 'Golf Club Set', price: 49999, image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Complete golf set' },
    { id: 107, name: 'Volleyball', price: 1299, image: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Beach/court volleyball' },
    { id: 108, name: 'Frisbee Disc', price: 599, image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400', category: 'Sports', subCategory: 'Outdoor Sports', description: 'Ultimate frisbee' },

    // Home - Kitchen Appliances (10 products)
    { id: 109, name: 'Air Fryer 5L', price: 6999, image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Oil-free cooking' },
    { id: 110, name: 'Coffee Machine', price: 12999, image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Espresso maker' },
    { id: 111, name: 'Microwave Oven', price: 8999, image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: '23L convection oven' },
    { id: 112, name: 'Blender 1000W', price: 3999, image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'High-speed blender' },
    { id: 113, name: 'Electric Kettle', price: 1499, image: 'https://images.unsplash.com/photo-1586105449897-20b5efeb3233?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: '1.8L fast boil' },
    { id: 114, name: 'Toaster 4-Slice', price: 2999, image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Auto pop-up toaster' },
    { id: 115, name: 'Food Processor', price: 7499, image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Multi-function chopper' },
    { id: 116, name: 'Rice Cooker', price: 2499, image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Auto keep warm' },
    { id: 117, name: 'Sandwich Maker', price: 1799, image: 'https://images.unsplash.com/photo-1607013251379-e6eecfffe234?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Grill & toast maker' },
    { id: 118, name: 'Juicer Machine', price: 4999, image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400', category: 'Home', subCategory: 'Kitchen Appliances', description: 'Cold press juicer' },

    // Home - Decor (8 products)
    { id: 119, name: 'Wall Clock Modern', price: 1999, image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400', category: 'Home', subCategory: 'Decor', description: 'Silent wall clock' },
    { id: 120, name: 'Table Lamp LED', price: 2499, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', category: 'Home', subCategory: 'Decor', description: 'Adjustable desk lamp' },
    { id: 121, name: 'Canvas Wall Art', price: 3999, image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400', category: 'Home', subCategory: 'Decor', description: 'Abstract painting set' },
    { id: 122, name: 'Ceramic Vase', price: 1499, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400', category: 'Home', subCategory: 'Decor', description: 'Decorative flower vase' },
    { id: 123, name: 'Throw Pillows Set', price: 1799, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', category: 'Home', subCategory: 'Decor', description: '4-piece cushion set' },
    { id: 124, name: 'Wall Mirror', price: 4999, image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400', category: 'Home', subCategory: 'Decor', description: 'Round decorative mirror' },
    { id: 125, name: 'Scented Candles', price: 899, image: 'https://images.unsplash.com/photo-1602874801007-e749d26a60bc?w=400', category: 'Home', subCategory: 'Decor', description: 'Aromatherapy candle set' },
    { id: 126, name: 'Photo Frames Set', price: 1299, image: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?w=400', category: 'Home', subCategory: 'Decor', description: 'Gallery wall frames' },
  ]);

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState('All');
  const [productQuantities, setProductQuantities] = useState({});

  const handleCloseCart = () => setShowCart(false);
  const handleShowCart = () => setShowCart(true);

  // Get unique categories and subcategories
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const getSubCategories = () => {
    if (selectedCategory === 'All') return [];
    return ['All', ...Array.from(new Set(
      products
        .filter(p => p.category === selectedCategory)
        .map(p => p.subCategory)
    ))];
  };

  // Filter products based on search, category, and subcategory
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSubCategory = selectedSubCategory === 'All' || product.subCategory === selectedSubCategory;
    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  // Group products by subcategory
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const key = product.subCategory;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(product);
    return acc;
  }, {});

  // Update quantity for a specific product
  const updateProductQuantity = (productId, value) => {
    const quantity = Math.max(1, parseInt(value) || 1);
    setProductQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }));
  };

  // Increase quantity for a product
  const increaseQuantity = (productId) => {
    const currentQty = productQuantities[productId] || 1;
    setProductQuantities(prev => ({
      ...prev,
      [productId]: currentQty + 1
    }));
  };

  // Decrease quantity for a product
  const decreaseQuantity = (productId) => {
    const currentQty = productQuantities[productId] || 1;
    if (currentQty > 1) {
      setProductQuantities(prev => ({
        ...prev,
        [productId]: currentQty - 1
      }));
    }
  };

  const addToCart = (product) => {
    const quantity = productQuantities[product.id] || 1;
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
    
    // Reset quantity selector after adding to cart
    setProductQuantities(prev => ({
      ...prev,
      [product.id]: 1
    }));
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => 
        item.id === productId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const getTotalItems = () => cart.reduce((total, item) => total + item.quantity, 0);
  
  const getTotalPrice = () => cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Reset subcategory when main category changes
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSelectedSubCategory('All');
  };

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      {/* Navigation Header */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-3" sticky="top">
        <Container fluid>
          <Navbar.Brand href="#home">MyShop</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#products">Products</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#contact">Contact</Nav.Link>
            </Nav>
            
            {/* Search Bar - Responsive */}
            <Form className="d-flex me-lg-3 my-2 my-lg-0" style={{ width: '100%', maxWidth: '300px' }}>
              <Form.Control
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ minWidth: '0' }}
              />
            </Form>

            <Button variant="outline-light" onClick={handleShowCart} className="mt-2 mt-lg-0">
              <span className="d-none d-sm-inline">Cart </span>
              <Badge bg="danger">{getTotalItems()}</Badge>
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Category Filter Buttons */}
      <Container fluid className="px-3 px-md-4 mb-3">
        <div className="d-flex gap-2 flex-wrap justify-content-center justify-content-md-start">
          {categories.map(category => (
            <Button
              key={category}
              size="sm"
              variant={selectedCategory === category ? 'primary' : 'outline-primary'}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </Container>

      {/* Subcategory Filter Buttons */}
      {selectedCategory !== 'All' && getSubCategories().length > 0 && (
        <Container fluid className="px-3 px-md-4 mb-4">
          <small className="text-muted d-block mb-2">{selectedCategory} Categories:</small>
          <div className="d-flex gap-2 flex-wrap">
            {getSubCategories().map(subCat => (
              <Badge
                key={subCat}
                bg={selectedSubCategory === subCat ? 'success' : 'secondary'}
                className="cursor-pointer p-2"
                style={{ cursor: 'pointer', fontSize: '0.85rem' }}
                onClick={() => setSelectedSubCategory(subCat)}
              >
                {subCat}
              </Badge>
            ))}
          </div>
        </Container>
      )}

      {/* Cart Modal */}
      <Modal show={showCart} onHide={handleCloseCart} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Cart ({getTotalItems()} items)</Modal.Title>
        </Modal.Header>

        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {cart.length === 0 ? (
            <p className="text-center text-muted py-4">Your cart is empty</p>
          ) : (
            <ListGroup variant="flush">
              {cart.map((item) => (
                <ListGroup.Item key={item.id}>
                  <Row className="align-items-center g-2">
                    <Col xs={3} sm={2}>
                      <img src={item.image} alt={item.name} className="img-fluid rounded" />
                    </Col>
                    <Col xs={9} sm={5}>
                      <h6 className="mb-1">{item.name}</h6>
                      <small className="text-muted d-block">{item.subCategory}</small>
                      <p className="mb-0 fw-bold">₹{item.price.toLocaleString()}</p>
                    </Col>
                    <Col xs={12} sm={5} className="text-sm-end">
                      <div className="d-flex align-items-center justify-content-between justify-content-sm-end mb-2">
                        <Button 
                          size="sm" 
                          variant="outline-secondary"
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </Button>
                        <span className="mx-3 fw-bold">{item.quantity}</span>
                        <Button 
                          size="sm" 
                          variant="outline-secondary"
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </Button>
                      </div>
                      <Button 
                        size="sm" 
                        variant="danger"
                        className="w-100"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </Button>
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Modal.Body>

        <Modal.Footer className="flex-column flex-sm-row">
          <h5 className="mb-2 mb-sm-0 w-100 w-sm-auto text-center text-sm-start">
            Total: ₹{getTotalPrice().toLocaleString()}
          </h5>
          <div className="d-flex gap-2 w-100 w-sm-auto">
            <Button variant="secondary" onClick={handleCloseCart} className="flex-fill flex-sm-grow-0">
              Continue
            </Button>
            <Button variant="success" className="flex-fill flex-sm-grow-0">
              Checkout
            </Button>
          </div>
        </Modal.Footer>
      </Modal>

      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        padding: '40px 20px', 
        color: 'white',
        width: '100%'
      }}>
        <Container fluid className="px-3 px-md-4">
          <h1 className="mb-3" style={{ fontSize: 'clamp(1.5rem, 5vw, 3rem)' }}>Welcome to MyShop</h1>
          <p className="lead mb-3" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.25rem)' }}>
            Discover 100+ amazing products at great prices
          </p>
          {searchQuery && (
            <Badge bg="light" text="dark" className="fs-6">
              Results for "{searchQuery}"
            </Badge>
          )}
        </Container>
      </div>

      {/* Products by Subcategory Sections */}
      <Container fluid className="px-3 px-md-4 my-4">
        {Object.keys(groupedProducts).length === 0 ? (
          <div className="text-center py-5">
            <h4>No products found</h4>
            <p className="text-muted">Try adjusting your search or filter</p>
          </div>
        ) : (
          Object.keys(groupedProducts).map(subCategory => (
            <div key={subCategory} className="mb-5">
              <h3 className="mb-3 pb-2 border-bottom">
                {selectedCategory !== 'All' && `${selectedCategory} / `}
                {subCategory}
              </h3>
              <Row xs={1} sm={2} md={3} lg={4} xl={5} className="g-3 g-md-4">
                {groupedProducts[subCategory].map((product) => (
                  <Col key={product.id}>
                    <Card className="h-100 shadow-sm hover-shadow">
                      <Card.Img 
                        variant="top" 
                        src={product.image} 
                        style={{ height: '180px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400';
                        }}
                      />
                      <Card.Body className="d-flex flex-column">
                        <Card.Title style={{ fontSize: '0.95rem', minHeight: '42px' }}>
                          {product.name}
                        </Card.Title>
                        <Card.Text className="text-muted small" style={{ fontSize: '0.8rem' }}>
                          {product.description}
                        </Card.Text>
                        <Card.Text>
                          <Badge bg="secondary" className="small">{product.subCategory}</Badge>
                        </Card.Text>
                        <Card.Text className="fw-bold text-success" style={{ fontSize: '1.1rem' }}>
                          ₹{product.price.toLocaleString()}
                        </Card.Text>

                        {/* Quantity Selector */}
                        <div className="mb-2">
                          <Form.Label className="small mb-1">Quantity:</Form.Label>
                          <InputGroup size="sm">
                            <Button 
                              variant="outline-secondary"
                              onClick={() => decreaseQuantity(product.id)}
                            >
                              -
                            </Button>
                            <Form.Control
                              type="number"
                              min="1"
                              value={productQuantities[product.id] || 1}
                              onChange={(e) => updateProductQuantity(product.id, e.target.value)}
                              className="text-center"
                              style={{ maxWidth: '55px' }}
                            />
                            <Button 
                              variant="outline-secondary"
                              onClick={() => increaseQuantity(product.id)}
                            >
                              +
                            </Button>
                          </InputGroup>
                        </div>

                        <Button 
                          variant="primary"
                          size="sm"
                          onClick={() => addToCart(product)}
                        >
                          Add to Cart
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </div>
          ))
        )}
      </Container>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4 mt-5" style={{ width: '100%' }}>
        <Container>
          <p className="mb-2">© 2025 MyShop. All rights reserved.</p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a href="#" className="text-white text-decoration-none">Privacy Policy</a>
            <a href="#" className="text-white text-decoration-none">Terms of Service</a>
            <a href="#" className="text-white text-decoration-none">Contact Us</a>
          </div>
        </Container>
      </footer>

      <style jsx>{`
        .hover-shadow:hover {
          transform: translateY(-5px);
          transition: all 0.3s ease;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2) !important;
        }
        
        @media (max-width: 576px) {
          .card-title {
            font-size: 0.9rem !important;
          }
        }
      `}</style>
    </div>
  );
}

export default Sample;
