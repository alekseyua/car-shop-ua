"use client";

export function AppleLoginButton() {
  const handleAppleLogin = async () => {
    // Запускаем Apple authorization
    // Получаем identityToken и authorizationCode
    // Отправляем их на NestJS
  };

  return <button onClick={handleAppleLogin}>Continue with Apple</button>;
}
