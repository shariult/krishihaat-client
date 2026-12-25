import { ComponentPropsWithoutRef } from "react";

type FormElProps = ComponentPropsWithoutRef<"form">;

function FormEl({ className, children, ...rest }: FormElProps) {
  return (
    <form className={className} {...rest}>
      {children}
    </form>
  );
}

export default FormEl;