## توضیح پروژه

یه ساختاری داریم که سه سطح دسته‌بندی داره (category ، subCategory ، childCategory).
کار این تابع اینه که یه عنوان بهش می‌دیم و بین همه‌ی اینا می‌گرده ببینه این عنوان مال کدوم سطحه و در نهایت مسیر کاملش رو برمی‌گردونه.

چی‌کار میکنه؟

اول تو خود Category میگرده

بعد تو Subcategory

آخرشم تو ChildCategory
هرجا پیداش کنه، اطلاعات مربوط به همون سطح و همین‌طور کل مسیرش رو برمیگردونه.

مثلا:

وقتی عنوان "Patch Panels" رو بدیم، خروجیش این‌شکلی میشه:
```
level: ChildCategory
category: Communication & Networking
subCategory: Structured Cabling
childCategory: Patch Panels
path: [ "Communication & Networking", "Structured Cabling", "Patch Panels" ]
```
چند نکته

کد خیلی ساده‌ست؛ فقط یه حلقه‌ست که سه سطح رو چک میکنه.
پیچیدگیش هم عملاً O(n) هست و قابل گسترش هم هست.