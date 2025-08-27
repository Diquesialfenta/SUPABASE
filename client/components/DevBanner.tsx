import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Database, ExternalLink } from "lucide-react"

const isDevMode = !import.meta.env.VITE_SUPABASE_URL || 
                  import.meta.env.VITE_SUPABASE_URL === 'your_supabase_project_url'

export default function DevBanner() {
  if (!isDevMode) return null

  return (
    <Alert className="mb-4 border-yellow-200 bg-yellow-50">
      <Database className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <div>
          <strong>Development Mode:</strong> Supabase not configured. Authentication features are disabled.
        </div>
        <Button
          size="sm"
          variant="outline"
          className="ml-4 border-yellow-300 text-yellow-700 hover:bg-yellow-100"
          onClick={() => {
            alert('Please use the MCP panel in Builder.io to connect to Supabase. Look for "Connect to Supabase" option.')
          }}
        >
          <ExternalLink className="h-3 w-3 mr-1" />
          Connect Supabase
        </Button>
      </AlertDescription>
    </Alert>
  )
}
