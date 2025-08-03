import React, { useState, useEffect, useRef } from 'react';
import { AddOnIcon, Arrow, CheckedIcon, CrossedIcon, DollarSvg, DropdownIcon } from '../assets/Svg';

function Pricing() {
  const [activeTab, setActiveTab] = useState('Packages');
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const tabs = ['Home', 'About', 'Packages', 'Contact Us'];
  const [selectedTenure, setSelectedTenure] = useState("Month"); 
  const containerRef = useRef(null);
  const tabRefs = useRef({});
  const [selectedpackage,setSelectedPackage] =useState("Basic")
  useEffect(() => {
    const currentTab = tabRefs.current[activeTab];
    const container = containerRef.current;

    if (currentTab && container) {
      const containerRect = container.getBoundingClientRect();
      const tabRect = currentTab.getBoundingClientRect();
      
      setUnderlineStyle({
        left: tabRect.left - containerRect.left,
        width: tabRect.width,
      });
    }
  }, [activeTab]);
console.log(selectedTenure,"tenureee")
const packages = [
  {
    name: "Business",

    tiers: [
      {
        type: "Basic",
        monthlyPrice: "35,000 ",
        description :"Perfect for early-stage retailers looking to set up their online store and manage orders with ease.",
        yearlyPrice: "44,444",
        discountedyearlyprice: "40,000",
        features: {
          supportFeatures: [
            { name: "Email support ", description :"Email-based assistance for general queries and technical issues." , available: true },
            { name: "AI Chat ", description :"Smart chatbot for automated customer support and FAQs.", available: false },
            { name: "Auto uploader ",  description :"Upload products in bulk using CSV or integrated tools.", available: false },
          ],
          platformFeatures: [
            { name: "Online store builder with themes", description :"Build your store with customizable e-commerce templates.", available: false },
            { name: "Order & inventory management", description :"Manage stock, track orders, and sync inventory in real time.", available: false },
            { name: "Custom workflow automation", description :"Automate repetitive tasks with custom rules and triggers.", available: false },
          ],
          marketingAnalyticsFeatures: [
            { name: "Basic email campaign templates", description :"Ready-to-use email designs for marketing and engagement.", available: "Add On" },
            { name: "Social media scheduler ", description :"Plan and publish posts across all major social platforms.", available:  "Add On" },
            { name: "Advanced segmentation ", description :"Create targeted lists using customer behavior and data.", available:  "Add On" },
            { name: "Customer lifetime value tracking", description :"Analyze how much revenue each customer brings over time.", available:  "Add On" },
            { name: "Weekly performance reports ",  description :"Get automated weekly insights on store performance.", available:  "Add On"  },
          ],
        },
      },
      {
        type: "Pro",
        monthlyPrice: "55,000 ",
        yearlyPrice: "74,444 ",  
        discountedyearlyprice: "70,000",
        description :"Perfect for early-stage retailers looking to set up their online store and manage orders with ease.",
        
        features: {
          supportFeatures: [
            { name: "Email support ", description :"Email-based assistance for general queries and technical issues." , available: true },
            { name: "AI Chat ", description :"Smart chatbot for automated customer support and FAQs.", available: true },
            { name: "Auto uploader ",  description :"Upload products in bulk using CSV or integrated tools.", available: false },
          ],
          platformFeatures: [
            { name: "Online store builder with themes", description :"Build your store with customizable e-commerce templates.", available: false },
            { name: "Order & inventory management", description :"Manage stock, track orders, and sync inventory in real time.", available: false },
            { name: "Custom workflow automation", description :"Automate repetitive tasks with custom rules and triggers.", available: false },
          ],
          marketingAnalyticsFeatures: [
            { name: "Basic email campaign templates", description :"Ready-to-use email designs for marketing and engagement.", available: "Add On"},
            { name: "Social media scheduler ", description :"Plan and publish posts across all major social platforms.", available:  "Add On" },
            { name: "Advanced segmentation ", description :"Create targeted lists using customer behavior and data.", available:  "Add On"},
            { name: "Customer lifetime value tracking", description :"Analyze how much revenue each customer brings over time.", available: "Add On" },
            { name: "Weekly performance reports ",  description :"Get automated weekly insights on store performance.", available:  "Add On" },
          ],
        },
      },
    ],
  },
  {
    name: "Enterprise",
    tiers: [
      {
        type: "Basic",
        monthlyPrice: "38,000 ",
        yearlyPrice: "49,444 ", 
        discountedyearlyprice: "45000",
        description :"Perfect for early-stage retailers looking to set up their online store and manage orders with ease.",
       
        features: {
          supportFeatures: [
            { name: "Email support ", description :"Email-based assistance for general queries and technical issues." , available: true },
            { name: "AI Chat ", description :"Smart chatbot for automated customer support and FAQs.", available: true },
            { name: "Auto uploader ",  description :"Upload products in bulk using CSV or integrated tools.", available: false },
          ],
          platformFeatures: [
            { name: "Online store builder with themes", description :"Build your store with customizable e-commerce templates.", available: false },
            { name: "Order & inventory management", description :"Manage stock, track orders, and sync inventory in real time.", available: false },
            { name: "Custom workflow automation", description :"Automate repetitive tasks with custom rules and triggers.", available: false },
          ],
          marketingAnalyticsFeatures: [
            { name: "Basic email campaign templates", description :"Ready-to-use email designs for marketing and engagement.", available:  "Add On" },
            { name: "Social media scheduler ", description :"Plan and publish posts across all major social platforms.", available: "Add On" },
            { name: "Advanced segmentation ", description :"Create targeted lists using customer behavior and data.", available:  "Add On" },
            { name: "Customer lifetime value tracking", description :"Analyze how much revenue each customer brings over time.", available:  "Add On" },
            { name: "Weekly performance reports ",  description :"Get automated weekly insights on store performance.", available:  "Add On" },
          ],
        },
      },
      {
        type: "Pro",
        monthlyPrice: "60,000 ",
        yearlyPrice: "89,444 ",
        discountedyearlyprice: "85,000",
        description :"Perfect for early-stage retailers looking to set up their online store and manage orders with ease.",
        features: {
          supportFeatures: [
            { name: "Email support ", description :"Email-based assistance for general queries and technical issues." , available: true },
            { name: "AI Chat ", description :"Smart chatbot for automated customer support and FAQs.", available: true },
            { name: "Auto uploader ",  description :"Upload products in bulk using CSV or integrated tools.", available: false },
          ],
          platformFeatures: [
            { name: "Online store builder with themes", description :"Build your store with customizable e-commerce templates.", available: true },
            { name: "Order & inventory management", description :"Manage stock, track orders, and sync inventory in real time.", available: false },
            { name: "Custom workflow automation", description :"Automate repetitive tasks with custom rules and triggers.", available: false },
          ],
          marketingAnalyticsFeatures: [
            { name: "Basic email campaign templates", description :"Ready-to-use email designs for marketing and engagement.", available:  "Add On" },
            { name: "Social media scheduler ", description :"Plan and publish posts across all major social platforms.", available:  "Add On" },
            { name: "Advanced segmentation ", description :"Create targeted lists using customer behavior and data.", available:  "Add On" },
            { name: "Customer lifetime value tracking", description :"Analyze how much revenue each customer brings over time.", available:  "Add On" },
            { name: "Weekly performance reports ",  description :"Get automated weekly insights on store performance.", available:  "Add On" },
          ],
        },
      },
    ],
  },
];

return (
  <div className="overflow-x-hidden">
    <div className="relative bg-[#FBE3D838]">
      <div className="flex flex-col md:flex-row items-center justify-between px-4 py-4 gap-4" ref={containerRef}>
        <div className="text-[#14151A] font-[Montserrat] text-[2.2rem] sm:text-[3rem]">LOGO</div>

        <div className="flex flex-wrap justify-center gap-6 cursor-pointer text-[1.4rem] sm:text-[1.6rem] font-[Montserrat] text-[#0F132499]">
          {tabs.map((tab) => (
            <div
              key={tab}
              ref={(el) => (tabRefs.current[tab] = el)}
              onClick={() => setActiveTab(tab)}
              className={`pb-1 ${activeTab === tab ? 'text-[#FF9D00]' : 'hover:text-[#FF9D00]'}`}
            >
              {tab}
            </div>
          ))}
        </div>

        <div className='flex text-[Montserrat] text-[1.4rem] font-medium items-center gap-3 rounded-full shadow px-4 py-1'>
          <div> Contact Us</div> 
          <div>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10.4768 6.16591L6.00683 1.69591L7.18516 0.517578L13.6668 6.99924L7.18516 13.4809L6.00683 12.3026L10.4768 7.83258H0.333496V6.16591H10.4768Z" fill="black"/>
            </svg>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 h-[2px] bg-[#FF9D00] transition-all duration-300"
        style={{
          left: underlineStyle.left,
          width: underlineStyle.width,
        }}
      />
    </div>

    <div className="py-15 px-4 w-full md:w-[90%] lg:w-[80%] mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className='text-[2rem] sm:text-[2.4rem] font-[Merriweather] text-[#14151A]'>Select Subscription</p>
          <p className='text-[1.2rem] sm:text-[1.4rem] font-[Montserrat] text-[#0F132499]'>
            Select the package you think is good for your business.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 px-2">
          <div className="flex">
            <div
              onClick={() => setSelectedTenure("Month")}
              className={`border cursor-pointer py-2 px-10 rounded-full ${
                selectedTenure === "Month"
                  ? "z-10 bg-gradient-to-r from-[#F8E6DD] via-[#F9DED3] via-[#FCEADF] via-[#FEF4EA] via-[#FEF3E9] to-[#FEF3E9] border-[#F8E6DD]"
                  : "bg-[#fff] border-[#DEE0E3]"
              }`}
            >
              Monthly
            </div>
            <div
              onClick={() => setSelectedTenure("Year")}
              className={`border cursor-pointer py-2 px-10 rounded-full -ml-4 sm:-ml-8 ${
                selectedTenure === "Year"
                  ? "z-10 bg-gradient-to-r from-[#F8E6DD] via-[#F9DED3] via-[#FCEADF] via-[#FEF4EA] via-[#FEF3E9] to-[#FEF3E9] border-[#F8E6DD]"
                  : "bg-[#fff] border-[#DEE0E3]"
              }`}
            >
              Yearly
            </div>
          </div>

          <div className='flex items-center justify-center py-1 px-6 gap-2 border rounded-full border-[#DEE0E3]'>
            <div><DollarSvg/></div>
            <div>USD</div> 
            <div><DropdownIcon/></div>
          </div>
        </div>
      </div>

      <div className='mt-4 border border-[#E9EAEC]'></div>

      <div className='flex flex-wrap gap-2 font-[Montserrat] font-medium py-6 text-[1.2rem] sm:text-[1.4rem] cursor-pointer'>
        <div onClick={() => setSelectedPackage("Basic")} className={`rounded-full py-2 px-3 ${selectedpackage === "Basic" ? "bg-gradient-to-r from-[#F8E6DD] via-[#F9DED3] via-[#FCEADF] via-[#FEF4EA] via-[#FEF3E9] to-[#FEF3E9] shadow-sm border border-[#F8E6DD]" : "border border-[#DEE0E3]"}`}>Basic Package</div>
        <div onClick={() => setSelectedPackage("Pro")} className={`rounded-full py-2 px-3 ${selectedpackage === "Pro" ? "bg-gradient-to-r from-[#F8E6DD] via-[#F9DED3] via-[#FCEADF] via-[#FEF4EA] via-[#FEF3E9] to-[#FEF3E9] shadow-sm border border-[#F8E6DD]" : "border border-[#DEE0E3]"}`}>Pro Package</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {packages.map((pkg) => (
          <div key={pkg.name} className="p-6 bg-gradient-to-r from-[#F8E6DD] via-[#F9DED3] via-[#FCEADF] via-[#FEF4EA] via-[#FEF3E9] to-[#FEF3E9] rounded-[16px]">
            <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2'> 
              <div className="text-[2rem] sm:text-[2.5rem] font-[Montserrat] font-medium">{pkg.name}</div>
              {pkg.tiers
                .filter((tier) => tier.type === selectedpackage)
                .map((tier) => (
                  <div key={tier.type}>
                    {selectedTenure === "Month" ? (
                      <p className="text-[2.4rem] sm:text-[3rem] font-[Merriweather] font-normal">{tier.monthlyPrice}</p>
                    ) : (
                      <div className="flex items-baseline space-x-2">
                        <p className="text-[1.8rem] sm:text-[2rem] font-[Merriweather] font-normal line-through text-[#0A0F2940]">
                          {tier.yearlyPrice}
                        </p>
                        <p className="text-[2.4rem] sm:text-[3rem] font-[Merriweather] font-normal text-[#14151A]">
                          {tier.discountedyearlyprice}
                        </p>
                      </div>
                    )}
                  </div>
              ))}
            </div>

            {pkg.tiers
              .filter((tier) => tier.type === selectedpackage)
              .map((tier) => (
                <div key={tier.type} className="border-b-[1px] border-[#F9DED3]">
                  <div>
                    <div className='font-400 text-[1.2rem] mb-3 text-[#0F132499] font-[Montserrat]'> 
                      {tier.description}
                    </div>
                    <div className="border-t-[1px] border-[#F9DED3] py-4">
                      {tier.features.supportFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center py-2 justify-between">
                          <div>
                            <p className='text-[#14151A] font-[Montserrat] text-[1.4rem] font-medium'>{feature.name}</p> 
                            <p className='text-[1.2rem] text-[#0F132499] font-[Montserrat]'>{feature.description}</p>
                          </div>
                          <div>
                            {feature.available === true ? <CheckedIcon /> : feature.available === false ? <CrossedIcon /> : <AddOnIcon />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2">
                    <h5 className="font-semibold text-[1.4rem] bg-[#0A0F290A] font-[Montserrat] rounded px-4">Platform Features</h5>
                    {tier.features.platformFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center mt-2 py-2 justify-between">
                        <div>
                          <p className='text-[#14151A] text-[1.4rem] font-[Montserrat] font-medium'>{feature.name}</p> 
                          <p className='text-[1.2rem] text-[#0F132499] font-[Montserrat]'>{feature.description}</p>
                        </div>
                        <div>
                          {feature.available === true ? <CheckedIcon /> : feature.available === false ? <CrossedIcon /> : <AddOnIcon />}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2">
                    <h5 className="font-semibold text-[1.4rem] bg-[#0A0F290A] font-[Montserrat] rounded px-4">Marketing & Analytics Features</h5>
                    {tier.features.marketingAnalyticsFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center my-2 py-2 justify-between">
                        <div>
                          <p className='text-[#14151A] text-[1.4rem] font-[Montserrat] font-medium'>{feature.name}</p> 
                          <p className='text-[1.2rem] text-[#0F132499] font-[Montserrat]'>{feature.description}</p>
                        </div>
                        <div>
                          {feature.available === true ? <CheckedIcon /> : feature.available === false ? <CrossedIcon /> : <AddOnIcon />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className='flex flex-col sm:flex-row justify-between items-center gap-4 py-2 px-6 mt-4 rounded-full border border-[#FECFA5]'>
                <div>
                  <p className='text-[1.4rem] text-[#14151A] font-medium font-[Montserrat]'>Pay Online</p>
                  <p className='text-[1.2rem] text-[#14151A] font-[Montserrat] font-normal'>Access account instantly</p>
                </div>
                <div>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.4768 6.16591L6.00683 1.69591L7.18516 0.517578L13.6668 6.99924L7.18516 13.4809L6.00683 12.3026L10.4768 7.83258H0.333496V6.16591H10.4768Z" fill="black"/>
                  </svg>
                </div>
              </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

}

export default Pricing;