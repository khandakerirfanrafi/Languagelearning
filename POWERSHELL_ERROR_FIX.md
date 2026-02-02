# ⚠️ PowerShell Execution Policy Error - সমাধান

## 🔴 আপনার Error:

```
npm : File E:\Node JS\npm.ps1 cannot be loaded because running scripts is disabled on this system.
```

এটা Windows এর একটা security setting। চিন্তা করবেন না, সহজেই ঠিক করা যাবে!

---

## ✅ সমাধান - 3টি উপায়

### **উপায় ১: PowerShell কে Administrator হিসেবে চালান (সবচেয়ে সহজ)** ⭐

#### ধাপ ১: PowerShell বন্ধ করুন
বর্তমান PowerShell window বন্ধ করুন

#### ধাপ ২: Administrator PowerShell খুলুন
1. **Windows Key** চাপুন
2. লিখুন: `powershell`
3. **PowerShell** এ **Right Click** করুন
4. **"Run as administrator"** সিলেক্ট করুন
5. **Yes** ক্লিক করুন (UAC prompt এ)

#### ধাপ ৩: Execution Policy Change করুন
এই command লিখুন এবং **Enter** চাপুন:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### ধাপ ৪: Confirm করুন
যখন জিজ্ঞেস করবে, **Y** টাইপ করুন এবং **Enter** চাপুন

#### ধাপ ৫: প্রজেক্ট ফোল্ডারে যান
```powershell
cd "F:\Web Design & Development\Ielts SaaS"
```

#### ধাপ ৬: এখন npm install চালান
```powershell
npm install
```

✅ **এখন কাজ করবে!**

---

### **উপায় ২: Command Prompt ব্যবহার করুন** (সহজ বিকল্প)

PowerShell এর পরিবর্তে **Command Prompt** ব্যবহার করুন:

#### ধাপ ১: Command Prompt খুলুন
1. **Windows Key** চাপুন
2. লিখুন: `cmd`
3. **Command Prompt** খুলুন

#### ধাপ ২: প্রজেক্ট ফোল্ডারে যান
```cmd
cd "F:\Web Design & Development\Ielts SaaS"
```

#### ধাপ ৩: npm install চালান
```cmd
npm install
```

✅ **Command Prompt এ কোনো execution policy error নেই!**

---

### **উপায় ৩: VS Code Terminal ব্যবহার করুন** (সবচেয়ে ভালো)

#### ধাপ ১: VS Code খুলুন
আপনার প্রজেক্ট VS Code এ খোলা আছে

#### ধাপ ২: Terminal খুলুন
- **Ctrl + `** (backtick) চাপুন
- অথবা **Terminal → New Terminal**

#### ধাপ ৩: Terminal Type Change করুন
1. Terminal এর ডান পাশে **dropdown** দেখবেন (PowerShell লেখা)
2. Dropdown ক্লিক করুন
3. **"Command Prompt"** সিলেক্ট করুন

#### ধাপ ৪: npm install চালান
```cmd
npm install
```

✅ **কাজ করবে!**

---

## 🎯 আমার Recommendation:

**উপায় ৩ ব্যবহার করুন** (VS Code Terminal with Command Prompt)

কারণ:
- সবচেয়ে সহজ
- কোনো admin permission লাগবে না
- VS Code এ সব কিছু এক জায়গায়
- ভবিষ্যতে সব command এখানেই চালাতে পারবেন

---

## 📸 Visual Guide:

### VS Code Terminal খোলার উপায়:

```
VS Code Window
├── Menu Bar (File, Edit, View...)
├── Code Editor
└── Terminal (নিচে)
    ↓
    Ctrl + ` চাপুন
    ↓
    Terminal খুলবে
    ↓
    Dropdown থেকে "Command Prompt" সিলেক্ট করুন
    ↓
    npm install চালান
```

---

## ✅ সফল হলে দেখবেন:

```
npm install
npm WARN deprecated ...
added 500 packages in 2m
```

---

## ❌ যদি এখনও error আসে:

### Error: EACCES permission denied

**সমাধান:**
```cmd
npm cache clean --force
npm install
```

### Error: Network timeout

**সমাধান:**
```cmd
npm config set registry https://registry.npmjs.org/
npm install
```

---

## 🚀 পরবর্তী ধাপ (npm install সফল হলে):

1. ✅ Dependencies installed
2. এখন `.env.local` ফাইল setup করুন
3. তারপর `npm run dev` চালান

---

## 💡 Pro Tip:

ভবিষ্যতে সব npm commands **VS Code Terminal (Command Prompt mode)** এ চালান। এতে কোনো permission issue হবে না!

---

**এখন আবার চেষ্টা করুন! কাজ না হলে জানাবেন।** 🚀
