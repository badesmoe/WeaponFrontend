Asymmetrisk kryptering bruger to nøgler pr. person: en public key, som alle må kende, og en private key, som man kun selv kender. Det, den ene nøgle krypterer, kan kun den anden dekryptere.

Hvis jeg sender en hemmelig besked til fx Martin eller Morten, så krypterer jeg den med en af jeres public keys. Kun den persons private key kan dekryptere den, så det er kun fx Martin der kan kryptere det hvis jeg har brugt hans public key.

Når jeg så signerer en besked, sker det omvendt. Jeg signerer den med min private key, og en af jer tjekker signaturen med min public key. Så ved personen, at beskeden kommer fra mig og ikke er ændret.

Total antal nøgler: Skriver fx jeg og Martin begge veje, er der 4 nøgler i alt.