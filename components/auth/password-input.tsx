"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

type Props = Omit<React.ComponentProps<"input">, "type"> & {
  id: string
}

export function PasswordInput({ id, name, placeholder = "Enter your password", ...rest }: Props) {
  const [show, setShow] = useState(false)

  return (
    <InputGroup>
      <InputGroupInput
        id={id}
        name={name ?? id}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        {...rest}
      />
      <InputGroupAddon align="inline-end">
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={show ? "Hide password" : "Show password"}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </InputGroupAddon>
    </InputGroup>
  )
}
