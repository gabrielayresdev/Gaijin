import type { ComponentPropsWithRef } from "react";
import * as RadixToast from "@radix-ui/react-toast";
import { Root, Icon, Content, Title, Description, Viewport } from "./styles";

type Props = Omit<ComponentPropsWithRef<typeof RadixToast.Root>, "title"> & {
  title: string;
  description?: string;
  variant?: "error" | "success";
};

function Toast({ title, description, variant = "error", ...props }: Props) {
  return (
    <Root {...props}>
      <Icon aria-hidden $variant={variant} />
      <Content>
        <Title>{title}</Title>
        {description && <Description>{description}</Description>}
      </Content>
    </Root>
  );
}

const ToastProvider = RadixToast.Provider;
const ToastViewport = Viewport;

export { Toast, ToastProvider, ToastViewport };
