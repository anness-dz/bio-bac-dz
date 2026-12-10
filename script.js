(function () {
    'use strict';

    // السماح بقائمة الزر الأيمن على الصور وحقول الإدخال لتمكين نسخ الصور وحفظها
    document.addEventListener('contextmenu', function (e) {
        var target = e.target;
        if (target && target.closest && target.closest('img, picture, figure, svg, canvas, input, textarea, [contenteditable="true"]')) {
            return;
        }
        e.preventDefault();
    });

    // الإبقاء على منع اختصارات فحص المصدر وحفظ الصفحة (يمكن إزالتها لاحقاً إذا أردت)
    document.addEventListener('keydown', function (e) {
        var key = (e.key || '').toLowerCase();
        var ctrlOrMeta = e.ctrlKey || e.metaKey;
        if (
            e.key === 'F12' ||
            (ctrlOrMeta && (key === 'u' || key === 's')) ||
            (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) ||
            (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'u' || key === 'c'))
        ) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);
})();