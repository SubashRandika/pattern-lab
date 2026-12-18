// Records which components and render functions React runs, in order, without adding logging to the samples.
// In a test: vi.mock('react/jsx-dev-runtime', (original) => logRuns(original)), and the same for 'react/jsx-runtime'.

type AnyFunction = (...args: never[]) => unknown
type Runtime = Record<string, unknown>

const runs: string[] = []
const wrapped = new WeakMap<AnyFunction, AnyFunction>()

export const log = (name: string) => void runs.push(name)

/** Everything run since the last call. */
export const takeRuns = () => runs.splice(0)

type ClassComponent = new (...args: never[]) => { render(): unknown }
const isClass = (fn: AnyFunction) => Boolean((fn.prototype as { isReactComponent?: unknown } | undefined)?.isReactComponent)

/** A class is logged each time React calls its render. It keeps its name, and its static methods are inherited. */
function loggedClass(Base: ClassComponent, name: string): AnyFunction {
  const Logged = class extends Base {
    render() {
      log(name)
      return super.render()
    }
  }
  Object.defineProperty(Logged, 'name', { value: name })
  return Logged as unknown as AnyFunction
}

/** Same function every time, so React sees a stable component type. */
export function logged<T extends AnyFunction>(fn: T, name = fn.name): T {
  if (!wrapped.has(fn)) wrapped.set(fn, isClass(fn) ? loggedClass(fn as unknown as ClassComponent, name) : (...args: never[]) => { log(name); return fn(...args) })
  return wrapped.get(fn) as T
}

/**
 * `memo` returns an object, which `logRuns` cannot wrap. In a test: vi.mock('react', (original) => logMemo(original)),
 * and every component that a sample passes to `memo` is logged under its own name.
 */
export async function logMemo(original: () => Promise<unknown>): Promise<Runtime> {
  const react = (await original()) as Runtime & { memo: (component: AnyFunction, compare?: unknown) => unknown }
  return { ...react, memo: (component: AnyFunction, compare?: unknown) => react.memo(logged(component), compare) }
}

export async function logRuns(original: () => Promise<unknown>): Promise<Runtime> {
  const runtime = (await original()) as Runtime
  const wrap = (create: unknown) => (type: unknown, props: Record<string, unknown>, ...rest: unknown[]) => {
    const { children } = props
    const nextProps = typeof children === 'function' ? { ...props, children: logged(children as AnyFunction) } : props
    return (create as (...args: unknown[]) => unknown)(typeof type === 'function' ? logged(type as AnyFunction) : type, nextProps, ...rest)
  }
  return Object.fromEntries(Object.entries(runtime).map(([name, value]) => [name, name.startsWith('jsx') ? wrap(value) : value]))
}
