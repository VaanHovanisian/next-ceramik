import React from "react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Container } from "./container";
import { Nav } from "./nav";
import { Button } from "./ui";
import { MenuIcon } from "lucide-react";
import { Menu } from "./menu";

interface Props {
  className?: string;
}

export const Header: React.FC<Props> = (props) => {
  const { className } = props;
  return (
    <header className={cn("py-5", className)}>
      <Container className="flex items-center justify-between">
        <Logo />
        <Nav className="md:flex hidden" />
        <Menu>
          <Button>
            <MenuIcon />
          </Button>
        </Menu>
      </Container>
    </header>
  );
};
