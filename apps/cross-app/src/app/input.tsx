import { useState } from "react"
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddOn,
  InputProgressBar,
  InputRule,
  InputRules,
  InputSecurity,
} from "@trilogy-ds/react"
import { Text } from "react-native"

import { ScrollView } from "../components"
import { Wrapper } from "../components/wrapper"

const formatPhone = (text: string): string =>
  text
    .replace(/\D/g, "")
    .replace(/(.{2})/g, "$1 ")
    .trim()

export default function InputScreen() {
  const [password, setPassword] = useState("")
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [lastEvent, setLastEvent] = useState("Aucun événement")
  const [submitted, setSubmitted] = useState("—")
  const rules = [
    { label: "Huit caractères minimum", valid: password.length >= 8 },
    { label: "Un chiffre minimum", valid: /[0-9]/.test(password) },
    { label: "Une majuscule minimum", valid: /[A-Z]/.test(password) },
    { label: "Une minuscule minimum", valid: /[a-z]/.test(password) },
    { label: "Un caractère spécial", valid: /[^\w]/.test(password) },
  ]
  return (
    <ScrollView>
      <Wrapper title="Label">
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="nom@exemple.fr"
        />
      </Wrapper>
      <Wrapper title="Événements clavier et survol">
        <Input
          label="Recherche"
          type="search"
          onKeyUp={(key: string) => setLastEvent(`keyUp : ${key}`)}
          onKeyPress={(key: string) => setLastEvent(`keyPress : ${key}`)}
          onMouseEnter={() => setLastEvent("mouseEnter")}
          onMouseLeave={() => setLastEvent("mouseLeave")}
        />
        <Text>{lastEvent}</Text>
      </Wrapper>
      <Wrapper title="Champ obligatoire">
        <Input label="E-mail" type="email" required />
      </Wrapper>
      <Wrapper title="Formatage">
        <Input
          label="Téléphone"
          type="tel"
          defaultValue="0612345678"
          formatPattern={formatPhone}
        />
      </Wrapper>
      <Wrapper title="Validation au clavier">
        <Input
          label="Recherche"
          type="search"
          enterKeyHint="search"
          autoCapitalize="none"
          onSubmit={(value: string) => setSubmitted(value)}
        />
        <Text>{`Validé : ${submitted}`}</Text>
      </Wrapper>
      <Wrapper title="Types">
        <Input label="Téléphone" type="tel" />
        <Input label="Site web" type="url" />
        <Input label="Âge" type="number" min={18} max={99} />
        <Input label="Date" type="date" />
        <Input label="Date et heure" type="datetime-local" />
      </Wrapper>
      <Wrapper title="Dans un champ">
        <Field>
          <FieldLabel htmlFor="input-email">E-mail</FieldLabel>
          <Input
            id="input-email"
            accessibilityLabel="E-mail"
            type="email"
            autoComplete="email"
            placeholder="nom@exemple.fr"
          />
        </Field>
      </Wrapper>
      <Wrapper title="Préfixe et suffixe">
        <InputGroup>
          <InputGroupAddOn>
            <Text>€</Text>
          </InputGroupAddOn>
          <Input accessibilityLabel="Montant" type="number" />
          <InputGroupAddOn>
            <Text>EUR</Text>
          </InputGroupAddOn>
        </InputGroup>
      </Wrapper>
      <Wrapper title="Erreur">
        <Field>
          <FieldLabel htmlFor="input-name">Nom</FieldLabel>
          <Input
            id="input-name"
            accessibilityLabel="Nom"
            status="error"
            describedBy="input-name-error"
            accessibilityHint="Saisissez votre nom."
            required
          />
          <FieldError id="input-name-error">Saisissez votre nom.</FieldError>
        </Field>
      </Wrapper>
      <Wrapper title="Critères du mot de passe">
        <Field>
          <FieldLabel htmlFor="input-password">Mot de passe</FieldLabel>
          <InputGroup>
            <Input
              id="input-password"
              accessibilityLabel="Mot de passe"
              type={passwordVisible ? "text" : "password"}
              value={password}
              onValueChange={setPassword}
              autoComplete="new-password"
            />
            <InputGroupAddOn>
              <Button
                variant="ghost"
                onClick={() => setPasswordVisible((visible) => !visible)}
              >
                {passwordVisible ? "Masquer" : "Afficher"}
              </Button>
            </InputGroupAddOn>
          </InputGroup>
          <InputSecurity>
            <InputProgressBar accessibilityLabel="Critères remplis" />
            <InputRules accessibilityLabel="Critères du mot de passe">
              {rules.map((rule) => (
                <InputRule
                  key={rule.label}
                  valid={rule.valid}
                  validLabel="Rempli"
                  invalidLabel="À remplir"
                >
                  {rule.label}
                </InputRule>
              ))}
            </InputRules>
          </InputSecurity>
        </Field>
      </Wrapper>
      <Wrapper title="Icônes des critères">
        <InputRules
          accessibilityLabel="Critères avec icônes personnalisées"
          validIcon={<Text>✔</Text>}
          invalidIcon={<Text>✖</Text>}
        >
          <InputRule valid>Icônes de la liste</InputRule>
          <InputRule>Icônes de la liste</InputRule>
          <InputRule valid validIcon={<Text>★</Text>}>
            Icône de la règle
          </InputRule>
          <InputRule invalidIcon={<Text>☆</Text>}>Icône de la règle</InputRule>
        </InputRules>
      </Wrapper>
      <Wrapper title="États">
        <Input
          accessibilityLabel="Désactivé"
          disabled
          defaultValue="Désactivé"
        />
        <Input
          accessibilityLabel="Lecture seule"
          readOnly
          defaultValue="Lecture seule"
        />
        <Input accessibilityLabel="Succès" status="success" />
        <Input accessibilityLabel="Avertissement" status="warning" />
        <Input accessibilityLabel="Recherche" type="search" />
      </Wrapper>
    </ScrollView>
  )
}
