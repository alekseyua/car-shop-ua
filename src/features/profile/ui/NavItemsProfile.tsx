"use client";

import React, { useEffect } from "react";
import { toast } from "sonner";
import { useProfileStore } from "../model/profile.store";
import { handleLogout } from "@/src/processes/logout/model/logout";
import { useRouter, useSearchParams } from "@/src/i18n/navigation";
import { useAuthStore } from "../../auth-by-email/model/auth.store";
import { useOrderStore } from "../../order/model/useOrderStore";

const listNav = [
  { id: 0, title: "Мої замовлення" },
  { id: 1, title: "Історія замовлень" },
  { id: 2, title: "Редагувати профіль" },
  { id: 10, title: "Вийти" },
];

const GOOGLE_ERRORS: Record<string, string> = {
  GOOGLE_EMAIL_MISMATCH:
    "Email Google не збігається з email вашого облікового запису.",

  GOOGLE_ACCOUNT_ALREADY_LINKED:
    "Google вже прив'язаний до вашого облікового запису.",

  GOOGLE_ACCOUNT_ALREADY_IN_USE:
    "Цей Google-акаунт вже прив'язаний до іншого користувача.",

  GOOGLE_AUTH_FAILED: "Не вдалося виконати авторизацію через Google.",

  GOOGLE_IDENTITY_INVALID: "Не вдалося підтвердити обліковий запис Google.",

  INVALID_GOOGLE_LINK_STATE: "Сесія прив'язки Google недійсна або прострочена.",

  GOOGLE_LINK_STATE_ALREADY_USED: "Цю сесію прив'язки Google вже використано.",

  USER_NOT_FOUND: "Користувача не знайдено або його деактивовано.",
};

const NavItemsProfile = () => {
  const { currentSection, setCurrentSection } = useProfileStore();

  const getListMyOrders = useOrderStore((s) => s.getListMyOrders);

  const isAuthInitialized = useAuthStore((state) => state.isAuthInitialized);

  const route = useRouter();
  const searchParams = useSearchParams();

  const isEditProfile = searchParams.get("editProfile");
  const googleError = searchParams.get("googleError");
  const googleLinked = searchParams.get("googleLinked");

  // Выбор раздела профиля
  useEffect(() => {
    if (isEditProfile) {
      setCurrentSection(2);
    } else {
      setCurrentSection(0);
    }
  }, [setCurrentSection, isEditProfile]);

  // Обработка Google OAuth
  useEffect(() => {
    if (googleError) {
      toast.error(
        GOOGLE_ERRORS[googleError] ?? "Сталася помилка прив'язки Google.",
        {
          duration: 8000,
        },
      );
    }

    if (googleLinked === "success") {
      toast.success("Google успішно прив'язаний до вашого акаунту!");
    }

    if (googleError || googleLinked) {
      const params = new URLSearchParams(searchParams.toString());

      params.delete("googleError");
      params.delete("googleLinked");

      const query = params.toString();

      route.replace(query ? `?${query}` : "/profile", { scroll: false });
    }
  }, [googleError, googleLinked, searchParams, route]);

  // Загрузка заказов
  useEffect(() => {
    if (!isAuthInitialized || currentSection !== 0) return;

    void getListMyOrders();
  }, [isAuthInitialized, currentSection, getListMyOrders]);

  return (
    <nav className="w-full border-r border-gray-200 pr-4">
      <ul className="flex flex-col gap-1">
        {listNav.map((item) => {
          const isActive = currentSection === item.id;
          const isExit = item.id === 10;

          return (
            <li
              key={item.id}
              className={isExit ? "mt-5 border-t border-gray-200 pt-4" : ""}
            >
              <button
                type="button"
                onClick={async () => {
                  setCurrentSection(item.id);

                  if (isExit) {
                    await handleLogout();
                    route.push("/");
                  }
                }}
                className={`
                  flex w-full items-center rounded-lg px-4 py-3
                  text-left text-sm font-medium
                  transition-colors duration-200
                  ${
                    isExit
                      ? "border-l-4 border-transparent text-red-600 hover:bg-red-50 hover:text-red-700"
                      : isActive
                        ? "border-l-4 border-black bg-gray-100 text-black"
                        : "border-l-4 border-transparent text-gray-600 hover:bg-gray-50 hover:text-black"
                  }
                `}
              >
                {item.title}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default NavItemsProfile;
