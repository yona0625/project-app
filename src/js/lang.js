export const dict = {
  korean: {
    title: "설정",
    account: "계정",
    userSetting: "사용자 설정",
    backup: "백업",
    dataReset: "데이터 초기화",
    appSetting: "앱 설정",
    selectTheme: "테마 설정",
    selectLang: "언어 설정",
    otherInfo: "기타",
    appInfo: "앱 정보",
    policy: "정책",
    colorDefault: "blue (기본)",
    themeSet: "설정하기",
    langMessage: "언어 설정",
    setSystem: "시스템 설정",
    langSet: "설정하기",
    resetMessage: "정말 삭제하시겠습니까?",
    resetInfo: "삭제한 데이터는 복구할 수 없습니다.",
    resetBtn: "삭제",
    cancelBtn: "취소",
  },
  english: {
    title: "Settings",
    account: "Account",
    userSetting: "User Settings",
    backup: "Backup",
    dataReset: "Reset Data",
    appSetting: "App Settings",
    selectTheme: "Theme",
    selectLang: "Language",
    otherInfo: "Others",
    appInfo: "App Info",
    policy: "Policy",
    colorDefault: "blue (Default)",
    themeSet: "Apply",
    langMessage: "Language Setting",
    setSystem: "System Setting",
    langSet: "Apply",
    resetMessage: "Are you sure you want to delete?",
    resetInfo: "Deleted data cannot be recovered.",
    resetBtn: "Delete",
    cancelBtn: "Cancel",
  },
};
/* 언어 설정 적용 */
export function applyLang(lang) {

  // 시스템 설정 값
  if (lang === "system") {
    lang = navigator.language.startsWith("ko") ? "korean" : "english";
  }
  if (!dict[lang]) return;

  const langEng = document.querySelectorAll("[data-i18n]");
  langEng.forEach((el) => {
    const langKey = el.dataset.i18n;
    el.textContent = dict[lang][langKey];
  });
}
