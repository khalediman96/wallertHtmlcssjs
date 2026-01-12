function toggleLanguage() {
    const html = document.documentElement;
    const isArabic = html.getAttribute('lang') === 'ar';
    html.setAttribute('lang', isArabic ? 'en' : 'ar');
    html.setAttribute('dir', isArabic ? 'ltr' : 'rtl');
    document.querySelector('.lang-toggle').textContent = isArabic ? 'العربية' : 'English';
    
    // Update dashboard text
    document.querySelector('#dashboard h1').textContent = isArabic ? 'My Wallet' : 'محفظتي';
    document.querySelector('.balance h2').textContent = isArabic ? 'Your Balance' : 'رصيدك';
    document.querySelector('.notifications h3').textContent = isArabic ? 'Notifications' : 'الإشعارات';
    document.querySelectorAll('.notifications p')[0].textContent = isArabic ? 'Electricity bill due: SDG 5,000' : 'فاتورة الكهرباء مستحقة: 5,000 ج.س';
    document.querySelectorAll('.notifications p')[1].textContent = isArabic ? 'Complete KYC to unlock more features' : 'يرجى إكمال التحقق من الهوية لفتح ميزات إضافية';
    document.querySelectorAll('.actions button')[0].textContent = isArabic ? 'Pay Bills' : 'دفع الفواتير';
    document.querySelectorAll('.actions button')[1].textContent = isArabic ? 'Cash Transfer' : 'تحويل نقدي';
    document.querySelectorAll('.actions button')[2].textContent = isArabic ? 'ATM Top-Up' : 'شحن عبر الصراف';
    document.querySelectorAll('.actions button')[3].textContent = isArabic ? 'KYC Verification' : 'التحقق من الهوية';
    document.querySelectorAll('.actions button')[4].textContent = isArabic ? 'History' : 'السجل';
    
    // Update bill payment text
    document.querySelector('#bill-payment h1').textContent = isArabic ? 'Pay Bills' : 'دفع الفواتير';
    document.querySelector('.billers h3').textContent = isArabic ? 'Choose Bill' : 'اختر الفاتورة';
    document.querySelector('#biller').options[0].text = isArabic ? 'Electricity' : 'كهرباء';
    document.querySelector('#biller').options[1].text = isArabic ? 'Gas' : 'غاز';
    document.querySelector('#biller').options[2].text = isArabic ? 'Mobile Top-Up' : 'شحن موبايل';
    document.querySelector('#account-number').placeholder = isArabic ? 'Account Number' : 'رقم الحساب';
    document.querySelector('#amount').placeholder = isArabic ? 'Amount (SDG)' : 'المبلغ (ج.س)';
    document.querySelector('.billers button').textContent = isArabic ? 'Pay Now' : 'ادفع الآن';
    
    // Update KYC text
    document.querySelector('#kyc-verification h1').textContent = isArabic ? 'KYC Verification' : 'التحقق من الهوية';
    document.querySelector('.kyc-form h3').textContent = isArabic ? 'Complete Your Details' : 'أكمل بياناتك';
    document.querySelector('.kyc-form .progress-text').textContent = isArabic ? 'Step 1 of 3: Personal Information' : 'الخطوة 1 من 3: المعلومات الشخصية';
    document.querySelector('#full-name').placeholder = isArabic ? 'Full Name' : 'الاسم الكامل';
    document.querySelector('#national-id').placeholder = isArabic ? 'National ID Number' : 'رقم الهوية الوطنية';
    document.querySelector('#phone-number').placeholder = isArabic ? 'Phone Number' : 'رقم الهاتف';
    document.querySelector('#address').placeholder = isArabic ? 'Address' : 'العنوان';
    document.querySelector('.kyc-form button').textContent = isArabic ? 'Next' : 'التالي';
    document.querySelector('.kyc-document h3').textContent = isArabic ? 'Upload Documents' : 'رفع المستندات';
    document.querySelector('.kyc-document .progress-text').textContent = isArabic ? 'Step 2 of 3: ID Upload' : 'الخطوة 2 من 3: رفع الهوية';
    document.querySelector('.kyc-document .hint').textContent = isArabic ? 'Upload a clear photo of your National ID or Passport' : 'ارفع صورة واضحة لهويتك الوطنية أو جواز السفر';
    document.querySelectorAll('.kyc-document button')[0].textContent = isArabic ? 'Next' : 'التالي';
    document.querySelectorAll('.kyc-document button')[1].textContent = isArabic ? 'Back' : 'رجوع';
    document.querySelector('.kyc-selfie h3').textContent = isArabic ? 'Take a Selfie' : 'التقاط صورة شخصية';
    document.querySelector('.kyc-selfie .progress-text').textContent = isArabic ? 'Step 3 of 3: Selfie' : 'الخطوة 3 من 3: صورة شخصية';
    document.querySelector('.kyc-selfie .hint').textContent = isArabic ? 'Take a clear photo of your face in good lighting' : 'التقط صورة واضحة لوجهك في إضاءة جيدة';
    document.querySelectorAll('.kyc-selfie button')[0].textContent = isArabic ? 'Submit for Verification' : 'إرسال للتحقق';
    document.querySelectorAll('.kyc-selfie button')[1].textContent = isArabic ? 'Back' : 'رجوع';
    
    // Update P2P transfer text
    document.querySelector('#p2p-transfer h1').textContent = isArabic ? 'Cash Transfer' : 'تحويل نقدي';
    document.querySelector('.p2p-form h3').textContent = isArabic ? 'Transfer Details' : 'تفاصيل التحويل';
    document.querySelector('.p2p-form .progress-text').textContent = isArabic ? 'Step 1 of 2: Enter Details' : 'الخطوة 1 من 2: إدخال التفاصيل';
    document.querySelector('#recipient-phone').placeholder = isArabic ? 'Recipient Phone Number' : 'رقم هاتف المستلم';
    document.querySelector('#transfer-amount').placeholder = isArabic ? 'Amount (SDG)' : 'المبلغ (ج.س)';
    document.querySelector('#merchant').options[0].text = isArabic ? 'Choose Merchant' : 'اختر تاجر';
    document.querySelector('#merchant').options[1].text = isArabic ? 'Merchant 1 - Khartoum' : 'تاجر 1 - الخرطوم';
    document.querySelector('#merchant').options[2].text = isArabic ? 'Merchant 2 - Omdurman' : 'تاجر 2 - أم درمان';
    document.querySelector('#merchant').options[3].text = isArabic ? 'Merchant 3 - Bahri' : 'تاجر 3 - بحري';
    document.querySelector('.map-placeholder').textContent = isArabic ? 'Map: View nearby merchants' : 'خريطة: عرض مواقع التجار القريبين';
    document.querySelector('.p2p-form button').textContent = isArabic ? 'Next' : 'التالي';
    document.querySelector('.p2p-confirm h3').textContent = isArabic ? 'Confirm Transfer' : 'تأكيد التحويل';
    document.querySelector('.p2p-confirm .progress-text').textContent = isArabic ? 'Step 2 of 2: Confirmation' : 'الخطوة 2 من 2: التأكيد';
    document.querySelectorAll('.p2p-confirm p')[0].textContent = isArabic ? 'Recipient: ' : 'المستلم: ';
    document.querySelectorAll('.p2p-confirm p')[1].textContent = isArabic ? 'Amount: ' : 'المبلغ: ';
    document.querySelectorAll('.p2p-confirm p')[2].textContent = isArabic ? 'Merchant: ' : 'التاجر: ';
    document.querySelector('#otp').placeholder = isArabic ? 'Enter OTP' : 'أدخل رمز OTP';
    document.querySelectorAll('.p2p-confirm button')[0].textContent = isArabic ? 'Submit Request' : 'إرسال الطلب';
    document.querySelectorAll('.p2p-confirm button')[1].textContent = isArabic ? 'Back' : 'رجوع';
}

function showBillPayment() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('bill-payment').classList.remove('hidden');
    document.getElementById('kyc-verification').classList.add('hidden');
    document.getElementById('p2p-transfer').classList.add('hidden');
}

function showKYC() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('bill-payment').classList.add('hidden');
    document.getElementById('kyc-verification').classList.remove('hidden');
    document.getElementById('p2p-transfer').classList.add('hidden');
}

function showP2PTransfer() {
    document.getElementById('dashboard').classList.add('hidden');
    document.getElementById('bill-payment').classList.add('hidden');
    document.getElementById('kyc-verification').classList.add('hidden');
    document.getElementById('p2p-transfer').classList.remove('hidden');
}

function showDashboard() {
    document.getElementById('bill-payment').classList.add('hidden');
    document.getElementById('kyc-verification').classList.add('hidden');
    document.getElementById('p2p-transfer').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
}

function payBill() {
    const biller = document.getElementById('biller').value;
    const account = document.getElementById('account-number').value;
    const amount = document.getElementById('amount').value;
    if (account && amount) {
        alert(`Paying ${amount} SDG for ${biller} (Account: ${account})`);
    } else {
        alert('Please fill all fields.');
    }
}

function goToDocumentUpload() {
    const fullName = document.getElementById('full-name').value;
    const nationalId = document.getElementById('national-id').value;
    const phone = document.getElementById('phone-number').value;
    const address = document.getElementById('address').value;
    if (fullName && nationalId && phone && address) {
        document.querySelector('.kyc-form').classList.add('hidden');
        document.querySelector('.kyc-document').classList.remove('hidden');
        document.querySelector('.kyc-form .progress').style.width = '66%';
        document.querySelector('.kyc-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 2 من 3: رفع الهوية' : 'Step 2 of 3: ID Upload';
    } else {
        alert('Please fill all fields.');
    }
}

function goToSelfie() {
    const idDocument = document.getElementById('id-document').value;
    if (idDocument) {
        document.querySelector('.kyc-document').classList.add('hidden');
        document.querySelector('.kyc-selfie').classList.remove('hidden');
        document.querySelector('.kyc-form .progress').style.width = '100%';
        document.querySelector('.kyc-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 3 من 3: صورة شخصية' : 'Step 3 of 3: Selfie';
    } else {
        alert('Please upload an ID document.');
    }
}

function goBackToForm() {
    document.querySelector('.kyc-document').classList.add('hidden');
    document.querySelector('.kyc-form').classList.remove('hidden');
    document.querySelector('.kyc-form .progress').style.width = '33%';
    document.querySelector('.kyc-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 1 من 3: المعلومات الشخصية' : 'Step 1 of 3: Personal Information';
}

function goBackToDocument() {
    document.querySelector('.kyc-selfie').classList.add('hidden');
    document.querySelector('.kyc-document').classList.remove('hidden');
    document.querySelector('.kyc-form .progress').style.width = '66%';
    document.querySelector('.kyc-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 2 من 3: رفع الهوية' : 'Step 2 of 3: ID Upload';
}

function submitKYC() {
    const selfie = document.getElementById('selfie').value;
    if (selfie) {
        alert('KYC submitted for verification!');
        showDashboard();
    } else {
        alert('Please upload a selfie.');
    }
}

function goToP2PConfirm() {
    const recipientPhone = document.getElementById('recipient-phone').value;
    const amount = document.getElementById('transfer-amount').value;
    const merchant = document.getElementById('merchant').value;
    if (recipientPhone && amount && merchant) {
        document.querySelector('.p2p-form').classList.add('hidden');
        document.querySelector('.p2p-confirm').classList.remove('hidden');
        document.querySelector('.p2p-form .progress').style.width = '100%';
        document.querySelector('.p2p-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 2 من 2: التأكيد' : 'Step 2 of 2: Confirmation';
        document.getElementById('confirm-recipient').textContent = recipientPhone;
        document.getElementById('confirm-amount').textContent = amount;
        document.getElementById('confirm-merchant').textContent = document.getElementById('merchant').options[document.getElementById('merchant').selectedIndex].text;
    } else {
        alert('Please fill all fields.');
    }
}

function goBackToP2PForm() {
    document.querySelector('.p2p-confirm').classList.add('hidden');
    document.querySelector('.p2p-form').classList.remove('hidden');
    document.querySelector('.p2p-form .progress').style.width = '50%';
    document.querySelector('.p2p-form .progress-text').textContent = document.documentElement.getAttribute('lang') === 'ar' ? 'الخطوة 1 من 2: إدخال التفاصيل' : 'Step 1 of 2: Enter Details';
}

function submitP2P() {
    const otp = document.getElementById('otp').value;
    if (otp) {
        alert('P2P transfer request submitted!');
        showDashboard();
    } else {
        alert('Please enter OTP.');
    }
}

function showMessage(feature) {
    alert(`${feature} is under development.`);
}