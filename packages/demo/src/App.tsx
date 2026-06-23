import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PainAssessment } from '@/examples/PainAssessment'
import { PatientChart } from '@/examples/PatientChart'
import { ViewGallery } from '@/examples/ViewGallery'

export function App() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Clinical BodyMap</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Interactive male body diagram component for healthcare applications — pain assessment,
          chart review, and all diagram views.
        </p>
      </header>

      <Tabs defaultValue="pain">
        <TabsList className="mb-6 grid w-full grid-cols-3">
          <TabsTrigger value="pain">Pain assessment</TabsTrigger>
          <TabsTrigger value="chart">Patient chart</TabsTrigger>
          <TabsTrigger value="gallery">All views</TabsTrigger>
        </TabsList>

        <TabsContent value="pain">
          <PainAssessment />
        </TabsContent>
        <TabsContent value="chart">
          <PatientChart />
        </TabsContent>
        <TabsContent value="gallery">
          <ViewGallery />
        </TabsContent>
      </Tabs>
    </div>
  )
}
