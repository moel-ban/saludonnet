const steps = [
  { number: 1, label: 'Resumen', href: '/carrito' },
  { number: 2, label: 'Entrega', href: '/checkout' },
  { number: 3, label: 'Confirmación', href: null },
] as const;

export function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
  return <nav className="checkout-steps" aria-label="Progreso de la selección">
    <ol>
      {steps.map(step => <li key={step.number} className={step.number < current ? 'complete' : undefined} aria-current={step.number === current ? 'step' : undefined}>
        {step.href && step.number <= current
          ? <a href={step.href}><span>{step.number}</span>{step.label}</a>
          : <span className="checkout-step-label"><span>{step.number}</span>{step.label}</span>}
      </li>)}
    </ol>
  </nav>;
}
