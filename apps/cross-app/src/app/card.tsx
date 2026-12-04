import {
  Card,
  CardContent,
  CardFooter,
  CardGroup,
  CardGroupAddOn,
  CardHeader,
  CardImage,
  Sticker,
  Text,
  Title,
} from "@trilogy-ds/react"

import { ScrollView } from "@/components/scrollView/scrollView"

import { Wrapper } from "../components/wrapper"

const handleCardClick = (event: unknown) => console.log("Card:", event)

export default function CardScreen() {
  return (
    <ScrollView>
      <Wrapper title="Card">
        <Card
          onClick={handleCardClick}
          accessibilityLabel="Afficher les détails"
        >
          <CardContent>
            <Text>Afficher les détails</Text>
          </CardContent>
        </Card>
        <Card href="https://example.com" accessibilityLabel="Ouvrir le site">
          <CardContent>
            <Text>Ouvrir le site</Text>
          </CardContent>
        </Card>
        <Card borderRadius="sm" variant="shadow">
          <CardContent padding="md">
            <Text size="sm">borderRadius sm + padding md</Text>
          </CardContent>
        </Card>

        <Card orientation="horizontal" variant="shadow">
          <CardContent>
            <Text size="sm">image collée au bord</Text>
          </CardContent>
          <CardImage
            src="https://www.bouyguestelecom.fr/static/wbm/media/hub/Actu-1-WiFi-N1.webp"
            alt="Wi-Fi"
          />
        </Card>

        <Card orientation="horizontal" padding="none" variant="shadow">
          <CardContent>
            <Text size="sm">image inset</Text>
          </CardContent>
          <CardImage
            src="https://www.bouyguestelecom.fr/static/wbm/media/hub/Actu-1-WiFi-N1.webp"
            alt="Wi-Fi"
            inset
          />
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Text size="sm">lorem ipsum</Text>
          </CardContent>
        </Card>

        <CardGroup>
          <CardGroupAddOn>
            <Sticker background="accent">Black friday</Sticker>
          </CardGroupAddOn>
          <Card variant="shadow">
            <CardImage
              src="https://www.bouyguestelecom.fr/static/wbm/media/hub/Actu-1-WiFi-N1.webp"
              alt="Wi-Fi"
              aspectRatio={3}
            />
            <CardContent>
              <Text size="sm">lorem ipsum</Text>
            </CardContent>
          </Card>
        </CardGroup>

        <CardGroup>
          <CardGroupAddOn>
            <Title size="base">Black friday</Title>
          </CardGroupAddOn>
          <Card variant="outlined">
            <CardImage
              src="https://via.placeholder.com/150"
              alt="Black friday"
              aspectRatio={3}
            />
            <CardContent>
              <Text size="sm">lorem ipsum</Text>
            </CardContent>
          </Card>
        </CardGroup>

        <Card variant="accent-start">
          <CardContent>
            <Text size="sm">lorem ipsum</Text>
          </CardContent>
        </Card>

        <CardGroup>
          <CardGroupAddOn>
            <Title size="base">Black friday</Title>
          </CardGroupAddOn>
          <Card variant="accent-start">
            <CardImage
              src="https://via.placeholder.com/150"
              alt="Black friday"
              aspectRatio={3}
            />
            <CardContent>
              <Text size="sm">lorem ipsum</Text>
            </CardContent>
          </Card>
        </CardGroup>

        <CardGroup>
          <CardGroupAddOn>
            <Title size="base">Black friday</Title>
          </CardGroupAddOn>
          <Card variant="accent-start">
            <CardContent>
              <Text size="sm">lorem ipsum</Text>
            </CardContent>
          </Card>
        </CardGroup>

        <Card>
          <CardHeader>
            <Title size="base" color="inverse">
              Black friday
            </Title>
          </CardHeader>
          <CardContent background="secondary">
            <Text size="sm" color="inverse">
              lorem ipsum
            </Text>
          </CardContent>
        </Card>

        <Card variant="shadow">
          <CardContent>
            <Text size="sm">lorem ipsum</Text>
          </CardContent>
          <CardFooter>
            <Text size="sm">footer</Text>
          </CardFooter>
        </Card>

        <Card variant="shadow">
          <CardContent>
            <Text size="sm">lorem ipsum</Text>
          </CardContent>
          <CardFooter background="secondary">
            <Text size="sm" color="inverse">
              footer avec background
            </Text>
          </CardFooter>
        </Card>
      </Wrapper>
    </ScrollView>
  )
}
