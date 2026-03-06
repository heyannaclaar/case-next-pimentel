import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  titulo: string;
  descricao: string;
  link: string;
};

export default function ServiceCard({ titulo, descricao, link }: Props) {
  return (
    <Card className="flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      
      <CardHeader>
        <CardTitle>
          <h3 className="text-primary text-base leading-tight">
            {titulo}
          </h3>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {descricao}
        </p>
      </CardContent>

      <CardFooter>
        <Link href={link} className="w-full">
          <Button
            variant="outline"
            className="w-full border-meta-highlight text-primary hover:bg-meta-highlight/10"
          >
            Saiba Mais
          </Button>
        </Link>
      </CardFooter>

    </Card>
  );
}