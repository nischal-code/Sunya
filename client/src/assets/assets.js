import logo from "./logo.svg"
import right from "./right.svg"
import clogo1 from "./logo.png"
import clogo2 from "./logo2.jpg"
import clogo3 from "./logo3.jpg"
import clogo4 from "./logo4.jpg"
import pass from "./pass.jpg"
import client1 from "./Client1.jpg"
import client2 from "./Client2.jpg"
import client3 from "./Client3.webp"
import client4 from "./Client4.png"
import client5 from "./Client5.png"
import client6 from "./Client6.png"
import client7 from "./Client7.png"
import client8 from "./Client8.png"
import location from "./Map.png"
import video1 from "./hello.mp4"
import video2 from "./V1.mp4"
import video3 from "./V2.mp4"
import service1 from "./serviceLogo1.png"
import service2 from "./serviceLogo2.png"
import service3 from "./serviceLogo.png"
import service4 from "./serviceLogo3.png"
import service5 from "./serviceLogo4.png"
import service6 from "./serviceLogo5.png"
import service7 from "./serviceLogo6.png"
import Case from "./CaseDummy.png"
import creator from "./creator.jpg"
import BlogMain from "./Blog_main.png"
import Blog1 from "./Blog1.png"
import Blog2 from "./Blog2.png"
import Blog3 from "./Blog3.png"

export const assets = {
    logo,
    right
}
export const caseList =[
    {
        id:1,
        Case,
        creator,
        name:"Creator Summit Nepal",
        work : ["Video Production","Event Coverage","Photography","Reels"],
        desc :"We partnered with Creator Summit Nepal to produce cinematic event coverage, engaging social media content, and high-quality post-production that amplified the event's impact and reached audiences across multiple digital platforms.",
        title : [["Industry","Wedding & Event"],["Service","Photography, Event Planning"],["Duration","10 Days"]]
    },
    {
        id:2,
        creator,
        Case,
        name:"Creator Summit Nepal",
        work : ["Video Production","Event Coverage","Photography","Reels"],
        desc :"We partnered with Creator Summit Nepal to produce cinematic event coverage, engaging social media content, and high-quality post-production that amplified the event's impact and reached audiences across multiple digital platforms.",
        title : [["Industry","Wedding & Event"],["Service","Photography, Event Planning"],["Duration","10 Days"]]
    },
    {
        id:3,
        creator,
        Case,
        name:"Creator Summit Nepal",
        work : ["Video Production","Event Coverage","Photography","Reels"],
        desc :"We partnered with Creator Summit Nepal to produce cinematic event coverage, engaging social media content, and high-quality post-production that amplified the event's impact and reached audiences across multiple digital platforms.",
        title : [["Industry","Wedding & Event"],["Service","Photography, Event Planning"],["Duration","10 Days"]]
    },
    
]
export const clogo = [
    clogo1,
    clogo2,
    clogo3,
    clogo4
]
export const details = [
    [pass, "Miss Aunty", "One of the most energetic, dedicated and professional team of young entrepreneurs, who are not ashamed of admitting to their limitations, but rather work on their strengths and have added tremendiuos value to our brand. I am glad to have made the decision to work with them and would recommend the team of zinc anytime. - TOTAL DEDICATION - HIGHLY RECOMMENDED"],
    [pass, "Miss Aunty", "One of the most energetic, dedicated and professional team of young entrepreneurs, who are not ashamed of admitting to their limitations, but rather work on their strengths and have added tremendiuos value to our brand. I am glad to have made the decision to work with them and would recommend the team of zinc anytime. - TOTAL DEDICATION - HIGHLY RECOMMENDED"],
    [pass, "Miss Aunty", "One of the most energetic, dedicated and professional team of young entrepreneurs, who are not ashamed of admitting to their limitations, but rather work on their strengths and have added tremendiuos value to our brand. I am glad to have made the decision to work with them and would recommend the team of zinc anytime. - TOTAL DEDICATION - HIGHLY RECOMMENDED"]
]

export const Service = [
    { service: service1, heading: "Video Production", content: "Bring your brand to life with high-quality videos that capture attention, tell compelling stories, and drive engagement across every platform." },
    { service: service2, heading: "Social Media Management", content: "Grow your online presence with strategic content, audience engagement, and performance-driven social media management." },
    { service: service3, heading: "Post-Production & Editing", content: "Transform raw footage into polished, professional videos with cinematic editing, motion graphics, sound design, and color grading." },
    { service: service4, heading: "Content Creation", content: "Create compelling visual and written content designed to attract audiences, build trust, and strengthen your brand identity." },
    { service: service5, heading: "Digital Marketing", content: "Reach the right audience with data-driven marketing strategies that increase traffic, generate qualified leads, and maximize ROI." },
    { service: service6, heading: "Web Development", content: "Bring your brand to life with high-quality videos that capture attention, tell compelling stories, and drive engagement across every platform." },
    { service: service7, heading: "White-Label Wedding Video", content: "Reliable, behind-the-scenes editing services for wedding filmmakers and delivered under your brand with consistent quality and fast turnaround." }
]


export const cards = [
    {
        id: 1,
        image: client1,
        title: "Emirates Global Aluminium",
        description: "The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries. The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries."
    }, {
        id: 1,
        image: client2,
        title: "Emirates Global Aluminium",
        description: "The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries. The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries."
    }, {
        id: 1,
        image: client3,
        title: "Emirates Global Aluminium",
        description: "The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries. The aim of the campaign was to increase lead generation, boost sales conversion, and promote brand awareness. The result of our focused marketing strategy was a total of 1000+ leads generated, an impressive 68% increase in inquiries."
    }
]
export const map = {
    img: location
}
export const main={
    BlogMain
} 
export const blog =[
    {img:Blog1,head:"Why Every Modern Brand Needs High-Quality Video Content",desc:"In today's digital world, attention spans are shorter than ever....."},
    {img:Blog2,head:"Building Fast, Secure, and Scalable Websites for Modern Businesses",desc:"In today's digital world, attention spans are shorter than ever....."},
    {img:Blog3,head:"Why Every Modern Brand Needs High-Quality Video Content",desc:"In today's digital world, attention spans are shorter than ever....."}
]

export const COUNTRIES = [
    { name: "Afghanistan", code: "AF", dial: "+93" },
    { name: "Albania", code: "AL", dial: "+355" },
    { name: "Algeria", code: "DZ", dial: "+213" },
    { name: "Andorra", code: "AD", dial: "+376" },
    { name: "Angola", code: "AO", dial: "+244" },
    { name: "Antigua and Barbuda", code: "AG", dial: "+1-268" },
    { name: "Argentina", code: "AR", dial: "+54" },
    { name: "Armenia", code: "AM", dial: "+374" },
    { name: "Australia", code: "AU", dial: "+61" },
    { name: "Austria", code: "AT", dial: "+43" },
    { name: "Azerbaijan", code: "AZ", dial: "+994" },
    { name: "Bahamas", code: "BS", dial: "+1-242" },
    { name: "Bahrain", code: "BH", dial: "+973" },
    { name: "Bangladesh", code: "BD", dial: "+880" },
    { name: "Barbados", code: "BB", dial: "+1-246" },
    { name: "Belarus", code: "BY", dial: "+375" },
    { name: "Belgium", code: "BE", dial: "+32" },
    { name: "Belize", code: "BZ", dial: "+501" },
    { name: "Benin", code: "BJ", dial: "+229" },
    { name: "Bhutan", code: "BT", dial: "+975" },
    { name: "Bolivia", code: "BO", dial: "+591" },
    { name: "Bosnia and Herzegovina", code: "BA", dial: "+387" },
    { name: "Botswana", code: "BW", dial: "+267" },
    { name: "Brazil", code: "BR", dial: "+55" },
    { name: "Brunei", code: "BN", dial: "+673" },
    { name: "Bulgaria", code: "BG", dial: "+359" },
    { name: "Burkina Faso", code: "BF", dial: "+226" },
    { name: "Burundi", code: "BI", dial: "+257" },
    { name: "Cambodia", code: "KH", dial: "+855" },
    { name: "Cameroon", code: "CM", dial: "+237" },
    { name: "Canada", code: "CA", dial: "+1" },
    { name: "Cape Verde", code: "CV", dial: "+238" },
    { name: "Central African Republic", code: "CF", dial: "+236" },
    { name: "Chad", code: "TD", dial: "+235" },
    { name: "Chile", code: "CL", dial: "+56" },
    { name: "China", code: "CN", dial: "+86" },
    { name: "Colombia", code: "CO", dial: "+57" },
    { name: "Comoros", code: "KM", dial: "+269" },
    { name: "Congo", code: "CG", dial: "+242" },
    { name: "Costa Rica", code: "CR", dial: "+506" },
    { name: "Croatia", code: "HR", dial: "+385" },
    { name: "Cuba", code: "CU", dial: "+53" },
    { name: "Cyprus", code: "CY", dial: "+357" },
    { name: "Czech Republic", code: "CZ", dial: "+420" },
    { name: "Denmark", code: "DK", dial: "+45" },
    { name: "Djibouti", code: "DJ", dial: "+253" },
    { name: "Dominica", code: "DM", dial: "+1-767" },
    { name: "Dominican Republic", code: "DO", dial: "+1-809" },
    { name: "Ecuador", code: "EC", dial: "+593" },
    { name: "Egypt", code: "EG", dial: "+20" },
    { name: "El Salvador", code: "SV", dial: "+503" },
    { name: "Equatorial Guinea", code: "GQ", dial: "+240" },
    { name: "Eritrea", code: "ER", dial: "+291" },
    { name: "Estonia", code: "EE", dial: "+372" },
    { name: "Eswatini", code: "SZ", dial: "+268" },
    { name: "Ethiopia", code: "ET", dial: "+251" },
    { name: "Fiji", code: "FJ", dial: "+679" },
    { name: "Finland", code: "FI", dial: "+358" },
    { name: "France", code: "FR", dial: "+33" },
    { name: "Gabon", code: "GA", dial: "+241" },
    { name: "Gambia", code: "GM", dial: "+220" },
    { name: "Georgia", code: "GE", dial: "+995" },
    { name: "Germany", code: "DE", dial: "+49" },
    { name: "Ghana", code: "GH", dial: "+233" },
    { name: "Greece", code: "GR", dial: "+30" },
    { name: "Grenada", code: "GD", dial: "+1-473" },
    { name: "Guatemala", code: "GT", dial: "+502" },
    { name: "Guinea", code: "GN", dial: "+224" },
    { name: "Guinea-Bissau", code: "GW", dial: "+245" },
    { name: "Guyana", code: "GY", dial: "+592" },
    { name: "Haiti", code: "HT", dial: "+509" },
    { name: "Honduras", code: "HN", dial: "+504" },
    { name: "Hungary", code: "HU", dial: "+36" },
    { name: "Iceland", code: "IS", dial: "+354" },
    { name: "India", code: "IN", dial: "+91" },
    { name: "Indonesia", code: "ID", dial: "+62" },
    { name: "Iran", code: "IR", dial: "+98" },
    { name: "Iraq", code: "IQ", dial: "+964" },
    { name: "Ireland", code: "IE", dial: "+353" },
    { name: "Israel", code: "IL", dial: "+972" },
    { name: "Italy", code: "IT", dial: "+39" },
    { name: "Jamaica", code: "JM", dial: "+1-876" },
    { name: "Japan", code: "JP", dial: "+81" },
    { name: "Jordan", code: "JO", dial: "+962" },
    { name: "Kazakhstan", code: "KZ", dial: "+7" },
    { name: "Kenya", code: "KE", dial: "+254" },
    { name: "Kiribati", code: "KI", dial: "+686" },
    { name: "Kuwait", code: "KW", dial: "+965" },
    { name: "Kyrgyzstan", code: "KG", dial: "+996" },
    { name: "Laos", code: "LA", dial: "+856" },
    { name: "Latvia", code: "LV", dial: "+371" },
    { name: "Lebanon", code: "LB", dial: "+961" },
    { name: "Lesotho", code: "LS", dial: "+266" },
    { name: "Liberia", code: "LR", dial: "+231" },
    { name: "Libya", code: "LY", dial: "+218" },
    { name: "Liechtenstein", code: "LI", dial: "+423" },
    { name: "Lithuania", code: "LT", dial: "+370" },
    { name: "Luxembourg", code: "LU", dial: "+352" },
    { name: "Madagascar", code: "MG", dial: "+261" },
    { name: "Malawi", code: "MW", dial: "+265" },
    { name: "Malaysia", code: "MY", dial: "+60" },
    { name: "Maldives", code: "MV", dial: "+960" },
    { name: "Mali", code: "ML", dial: "+223" },
    { name: "Malta", code: "MT", dial: "+356" },
    { name: "Marshall Islands", code: "MH", dial: "+692" },
    { name: "Mauritania", code: "MR", dial: "+222" },
    { name: "Mauritius", code: "MU", dial: "+230" },
    { name: "Mexico", code: "MX", dial: "+52" },
    { name: "Micronesia", code: "FM", dial: "+691" },
    { name: "Moldova", code: "MD", dial: "+373" },
    { name: "Monaco", code: "MC", dial: "+377" },
    { name: "Mongolia", code: "MN", dial: "+976" },
    { name: "Montenegro", code: "ME", dial: "+382" },
    { name: "Morocco", code: "MA", dial: "+212" },
    { name: "Mozambique", code: "MZ", dial: "+258" },
    { name: "Myanmar", code: "MM", dial: "+95" },
    { name: "Namibia", code: "NA", dial: "+264" },
    { name: "Nauru", code: "NR", dial: "+674" },
    { name: "Nepal", code: "NP", dial: "+977" },
    { name: "Netherlands", code: "NL", dial: "+31" },
    { name: "New Zealand", code: "NZ", dial: "+64" },
    { name: "Nicaragua", code: "NI", dial: "+505" },
    { name: "Niger", code: "NE", dial: "+227" },
    { name: "Nigeria", code: "NG", dial: "+234" },
    { name: "North Korea", code: "KP", dial: "+850" },
    { name: "North Macedonia", code: "MK", dial: "+389" },
    { name: "Norway", code: "NO", dial: "+47" },
    { name: "Oman", code: "OM", dial: "+968" },
    { name: "Pakistan", code: "PK", dial: "+92" },
    { name: "Palau", code: "PW", dial: "+680" },
    { name: "Palestine", code: "PS", dial: "+970" },
    { name: "Panama", code: "PA", dial: "+507" },
    { name: "Papua New Guinea", code: "PG", dial: "+675" },
    { name: "Paraguay", code: "PY", dial: "+595" },
    { name: "Peru", code: "PE", dial: "+51" },
    { name: "Philippines", code: "PH", dial: "+63" },
    { name: "Poland", code: "PL", dial: "+48" },
    { name: "Portugal", code: "PT", dial: "+351" },
    { name: "Qatar", code: "QA", dial: "+974" },
    { name: "Romania", code: "RO", dial: "+40" },
    { name: "Russia", code: "RU", dial: "+7" },
    { name: "Rwanda", code: "RW", dial: "+250" },
    { name: "Saint Kitts and Nevis", code: "KN", dial: "+1-869" },
    { name: "Saint Lucia", code: "LC", dial: "+1-758" },
    { name: "Saint Vincent and the Grenadines", code: "VC", dial: "+1-784" },
    { name: "Samoa", code: "WS", dial: "+685" },
    { name: "San Marino", code: "SM", dial: "+378" },
    { name: "Sao Tome and Principe", code: "ST", dial: "+239" },
    { name: "Saudi Arabia", code: "SA", dial: "+966" },
    { name: "Senegal", code: "SN", dial: "+221" },
    { name: "Serbia", code: "RS", dial: "+381" },
    { name: "Seychelles", code: "SC", dial: "+248" },
    { name: "Sierra Leone", code: "SL", dial: "+232" },
    { name: "Singapore", code: "SG", dial: "+65" },
    { name: "Slovakia", code: "SK", dial: "+421" },
    { name: "Slovenia", code: "SI", dial: "+386" },
    { name: "Solomon Islands", code: "SB", dial: "+677" },
    { name: "Somalia", code: "SO", dial: "+252" },
    { name: "South Africa", code: "ZA", dial: "+27" },
    { name: "South Korea", code: "KR", dial: "+82" },
    { name: "South Sudan", code: "SS", dial: "+211" },
    { name: "Spain", code: "ES", dial: "+34" },
    { name: "Sri Lanka", code: "LK", dial: "+94" },
    { name: "Sudan", code: "SD", dial: "+249" },
    { name: "Suriname", code: "SR", dial: "+597" },
    { name: "Sweden", code: "SE", dial: "+46" },
    { name: "Switzerland", code: "CH", dial: "+41" },
    { name: "Syria", code: "SY", dial: "+963" },
    { name: "Taiwan", code: "TW", dial: "+886" },
    { name: "Tajikistan", code: "TJ", dial: "+992" },
    { name: "Tanzania", code: "TZ", dial: "+255" },
    { name: "Thailand", code: "TH", dial: "+66" },
    { name: "Timor-Leste", code: "TL", dial: "+670" },
    { name: "Togo", code: "TG", dial: "+228" },
    { name: "Tonga", code: "TO", dial: "+676" },
    { name: "Trinidad and Tobago", code: "TT", dial: "+1-868" },
    { name: "Tunisia", code: "TN", dial: "+216" },
    { name: "Turkey", code: "TR", dial: "+90" },
    { name: "Turkmenistan", code: "TM", dial: "+993" },
    { name: "Tuvalu", code: "TV", dial: "+688" },
    { name: "Uganda", code: "UG", dial: "+256" },
    { name: "Ukraine", code: "UA", dial: "+380" },
    { name: "United Arab Emirates", code: "AE", dial: "+971" },
    { name: "United Kingdom", code: "GB", dial: "+44" },
    { name: "United States", code: "US", dial: "+1" },
    { name: "Uruguay", code: "UY", dial: "+598" },
    { name: "Uzbekistan", code: "UZ", dial: "+998" },
    { name: "Vanuatu", code: "VU", dial: "+678" },
    { name: "Vatican City", code: "VA", dial: "+379" },
    { name: "Venezuela", code: "VE", dial: "+58" },
    { name: "Vietnam", code: "VN", dial: "+84" },
    { name: "Yemen", code: "YE", dial: "+967" },
    { name: "Zambia", code: "ZM", dial: "+260" },
    { name: "Zimbabwe", code: "ZW", dial: "+263" },
];

export const c_List = [
    client1,
    client2,
    client3,
    client4,
    client5,
    client6,
    client7,
    client8,
    clogo4
]

export const video = {
    video1,
    video2,
    video3
}

