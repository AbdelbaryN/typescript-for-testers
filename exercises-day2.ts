// =====================================================================
// تمارين Problem Solving: Variables و Data Types و Operators و Conditions
// =====================================================================
// - حل كل تمرين تحت السؤال بتاعه
// - تمارين "توقّع الناتج": اكتب إجابتك في كومنت الأول، وبعدين شغّل الكود واتأكد
// - شغّل الملف بالأمر:  npx tsx exercises-day2.ts
// - لو عايز تشغّل تمرين لوحده، اعمل comment على الباقي
// =====================================================================

export {};

// ---------------------------------------------------------------------
// تمرين 1: بيانات منتج
// ---------------------------------------------------------------------
// عرّف المتغيرات دي بالنوع المناسب، واختار const أو let صح:
// - اسم المنتج: Wireless Mouse
// - السعر: 349.99
// - موجود في المخزن: نعم
// - كود الخصم: مفيش كود لسه (بس ممكن يتحط بعدين)
// بعدين اطبع سطر واحد بالشكل ده باستخدام template literal:
// Wireless Mouse | 349.99 EGP | In stock: true | Coupon: null

// اكتب الحل هنا
const product =  'WirelessMouse' ;      
let price   = 349.99;                     
let instock = true ;                     
let coupon  = null ;                     

console.log (`ProductName: ${product} |Price: ${price} | Instock: ${instock} | Coupon: ${coupon}`);

// ---------------------------------------------------------------------
// تمرين 2: توقّع الناتج (Strings)
// ---------------------------------------------------------------------
const message = '  Login Successful!  ';

// console.log(message.length);
// console.log(message.trim().length);
// console.log(message.includes('success'));
// console.log(message.toLowerCase().includes('success'));
// console.log(message.trim().toUpperCase());
// console.log(message.replace('Login', 'Logout'));

// إجاباتك:
// 1.22
// 2.17
// 3.true
// 4.true
// 5.LOGIN SUCCESSFULL
// 6. log out Successfull


// ---------------------------------------------------------------------
// تمرين 3: توقّع الناتج (Numbers)
// ---------------------------------------------------------------------
// console.log('10' + 5);
// console.log(10 + 5);
// console.log(Number('10') + 5);
// console.log(Number('10 EGP'));
// console.log(10 % 3);
// console.log(2 ** 4);
// console.log(100 + 50 * 2);

// إجاباتك:
// 1.105
// 2.15
// 3.15
// 4.NaN
// 5.1
// 6.16
// 7.200


// ---------------------------------------------------------------------
// تمرين 4: صلّح الأخطاء
// ---------------------------------------------------------------------
// الكود ده فيه 4 أخطاء TypeScript. شيل الـ comment، شوف الخط الأحمر،
// وصلّح كل سطر من غير ما تمسحه. واكتب جنب كل سطر سبب الغلط.



let retryCount1 : number|string  = '3' ;    // let retryCount: number = '3';

let shop ;   // const baseUrl = 'https://staging.shop.com';
const baseUrl = 'https://staging.shop.com';
let main= `https://${shop}.com`; // baseUrl = 'https://shop.com';

let username: null|string = null;  // let username: string = null;

type browser = 'chromium' | 'firefox' | 'webkit' ;   // let browser: 'chromium' | 'firefox' | 'webkit' = 'chrome';
 let browser ='chromium';
 

// ---------------------------------------------------------------------
// تمرين 5: Type Alias
// ---------------------------------------------------------------------
// 1. اعمل type اسمه HttpMethod يقبل: GET و POST و PUT و DELETE بس
// 2. اعمل متغير requestMethod نوعه HttpMethod وقيمته POST
// 3. جرّب تديله قيمة 'PATCH' وشوف TypeScript هتقول إيه، وبعدين رجّعها POST

// اكتب الحل هنا
type HttpMethod = 'Get' | 'Post'|'Put' |'Delete';
let RequstMethod :HttpMethod= 'Post';
RequstMethod='Patch'; Error: Type '"Patch"' is not assignable to type 'HttpMethod'.
  RequstMethod='Post';

// ---------------------------------------------------------------------
// تمرين 6: توقّع الناتج (Comparison و Logical)
// ---------------------------------------------------------------------
const statusCode: number = 201;
const isLoggedIn: boolean = true;
const isAdmin: boolean = false;

// console.log(statusCode >= 200 && statusCode < 300);
// console.log(statusCode === 200);
// console.log(statusCode !== 200);
// console.log(isLoggedIn && isAdmin);
// console.log(isLoggedIn || isAdmin);
// console.log(!isAdmin);
// console.log(!(isLoggedIn && isAdmin));

// إجاباتك:
// 1.true
// 2.false
// 3.true
// 4.false
// 5.true
// 6.true
// 7.true


// ---------------------------------------------------------------------
// تمرين 7: حساب السلة
// ---------------------------------------------------------------------
// عندك منتجين في السلة:
//   - منتج 1: السعر 180 والكمية 2
//   - منتج 2: السعر 95 والكمية 3
// المطلوب:
// 1. احسب الـ subtotal
// 2. الضريبة 14% من الـ subtotal
// 3. الشحن: لو الـ subtotal أكبر من 500 يبقى 0، غير كده 50 (استخدم ternary)
// 4. الـ total = subtotal + الضريبة + الشحن
// 5. اطبع: Subtotal: ... | VAT: ... | Shipping: ... | Total: ...
// 6. اطبع هل الـ total = 735.3 ولا لأ (true أو false)
// 7. اطبع الـ VAT لوحده.. شايف حاجة غريبة؟ (فاكر 0.1 + 0.2؟)

// اكتب الحل هنا
let ItemPrice1= 180 ;
let ItemPrice2=95 ;
let qunatity1=2 ;
let qunatity2=3;
const subtotal=((ItemPrice1 * qunatity1)+(ItemPrice2*qunatity2));   
const vat  = subtotal* 0.14 
const shipping = 50 ;
const total= subtotal+vat
console.log (subtotal);
 console.log(vat.toFixed(2));
if (subtotal>500){
    console.log('you total price: '+total );
}
 else if (subtotal<=500){
console.log('the total price: ' +(total+vat ));
}
console.log(`subtotal: ${subtotal} |vat: ${vat.toFixed(2)} |shipping: ${shipping}| total: ${total}`);


// ---------------------------------------------------------------------
// تمرين 8: if / else - طول الباسورد
// ---------------------------------------------------------------------
// عندك متغير password.
// لو طوله 8 حروف أو أكتر اطبع: Password length is OK
// غير كده اطبع: Password is too short (X characters)  ← X هو الطول الفعلي
// جرّب الكود على: 'Abc123' و 'Abc12345' و 'MySecurePass1'

// اكتب الحل هنا
const passwordlength =8 ;
if (passwordlength>=8){
    console.log('Password length is OK');
} 
else {
    console.log ('Password is too short');
}

// ---------------------------------------------------------------------
// تمرين 9: else if - تصنيف الـ Status Code
// ---------------------------------------------------------------------
// اكتب كود ياخد statusCode ويطبع:
// - من 200 لـ 299:  ✅ Success
// - من 300 لـ 399:  ↪️ Redirect
// - من 400 لـ 499:  ⚠️ Client error
// - من 500 لـ 599:  ❌ Server error
// - أي حاجة تانية:   ❓ Unknown status
// جرّبه على: 200 و 301 و 404 و 503 و 99

// اكتب الحل هنا
let status_code=5000

if ( (status_code >=200 && status_code <=299))
    {console.log('success')}
else if (status_code>=300 && status_code<=399){
console.log('redirect');
}
else if (status_code>=400 && status_code<=499){
console.log('client error')
}
else if (status_code>=500 && status_code<=599){
    console.log('server error')
}
else(console.log('unknown status'));

// ---------------------------------------------------------------------
// تمرين 10: else if - سرعة الـ API
// ---------------------------------------------------------------------
// عندك responseTime بالـ milliseconds:
// - أقل من 500:          Fast 🚀
// - من 500 لأقل من 2000: Acceptable 👍
// - من 2000 لأقل من 5000: Slow 🐢 - report it
// - 5000 أو أكتر:        Timeout ❌
// جرّبه على: 120 و 500 و 1999 و 2000 و 7000

// اكتب الحل هنا
const responsetime1=120;
if(responsetime1<500){
    console.log('fast')
}
else if (responsetime1>=500 && responsetime1<2000){
    console.log('acceptable')
}
else if (responsetime1>=2000 && responsetime1<5000){
    console.log('slow - "report it"')
}
else(console.log ('timeout'));

// ---------------------------------------------------------------------
// تمرين 11: لاقي الـ bug
// ---------------------------------------------------------------------
// الكود ده المفروض يطبع Excellent لما الـ score يبقى 95، بس بيطبع Pass.
// ليه؟ صلّحه.

const score: number = 95;

if (score >= 50) {
  console.log('Pass');
} else if (score >= 75) {
  console.log('Very good');
} else if (score >= 90) {
  console.log('Excellent');
} else {
  console.log('Fail');
}

// السبب:


// ---------------------------------------------------------------------
// تمرين 12: فاليديشن فورم الـ Login
// ---------------------------------------------------------------------
// عندك email و password. اطبع رسالة واحدة بس حسب الترتيب ده:
// 1. لو الإيميل فاضي:                        Email is required
// 2. لو الإيميل مفيهوش @:                     Invalid email format
// 3. لو الباسورد فاضي:                       Password is required
// 4. لو الباسورد أقل من 8 حروف:              Password must be at least 8 characters
// 5. غير كده:                                ✅ Ready to login
// جرّب على:
//   ('', 'Pass1234') و ('qa.test.com', 'Pass1234') و ('qa@test.com', '')
//   و ('qa@test.com', 'Pass') و ('qa@test.com', 'Pass1234')
// تلميح: الإيميل ممكن يكون فيه مسافات زيادة، فاستخدم trim() الأول

// اكتب الحل هنا


// ---------------------------------------------------------------------
// تمرين 13 (Bonus): خصم حسب نوع العميل
// ---------------------------------------------------------------------
// type CustomerType = 'gold' | 'silver' | 'normal';
// - gold: خصم 20%
// - silver: خصم 10%
// - normal: مفيش خصم
// وكمان: لو السعر بعد الخصم أكبر من 1000 الشحن مجاني، غير كده 60
// اطبع: Type: ... | Price after discount: ... | Shipping: ... | Total: ...
// جرّبه بسعر 1200 على التلات أنواع.
//
// مهم: عرّف نوع العميل كده عشان تقدر تغيّره وتجرّب:
// const customerType = 'silver' as CustomerType;

// اكتب الحل هنا
