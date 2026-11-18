import { useState, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from "react";

// interface TextProps {
//   as?: ElementType
//   children: ReactNode
// }


type TextProps<T extends ElementType> = {
  as?: T
  children: ReactNode
} & ComponentPropsWithoutRef<T>


export function Text<T extends ElementType = 'p'>({ as, children, ...rest }: TextProps<T>) {
  const Tag = as ?? 'p'
  return (
    <Tag className="text-slate-200" {...rest} >{ children }</Tag>
  )
}