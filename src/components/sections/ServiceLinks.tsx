import Link from "next/link";

const link = "underline decoration-1 underline-offset-4 hover:decoration-2";

export function ServiceLinks({ className = "" }: { className?: string }) {
  return (
    <p className={`max-w-3xl text-lg leading-relaxed text-spruce/80 ${className}`}>
      Najczęściej montujemy <Link href="/klimatyzacja" className={link}>klimatyzację w domach i firmach</Link>,
      także <Link href="/klimatyzacja-walbrzych" className={link}>klimatyzację w Wałbrzychu</Link>. Pompy ciepła
      zakładamy w całej okolicy, m.in. <Link href="/pompy-ciepla-swidnica" className={link}>pompy ciepła w Świdnicy</Link>{" "}
      i <Link href="/pompy-ciepla-walbrzych" className={link}>pompy ciepła w Wałbrzychu</Link>. Do szczelnego domu
      dobieramy <Link href="/rekuperacja" className={link}>rekuperację z odzyskiem ciepła</Link>, a całość spina{" "}
      <Link href="/instalacje-elektryczne" className={link}>instalacja elektryczna z uprawnieniami SEP</Link>.
    </p>
  );
}
