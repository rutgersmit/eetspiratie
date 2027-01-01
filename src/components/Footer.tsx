import { version } from '../../package.json'

/** Shows the app version, plus the commit the Docker image was built from (if known). */
export default function Footer() {
  const commit = process.env.APP_COMMIT?.slice(0, 7)

  return (
    <footer className="py-4 text-center text-xs text-gray-500 print:hidden">
      Eetspiratie v{version}
      {commit && ` (${commit})`}
    </footer>
  )
}
