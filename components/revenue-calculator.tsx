"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export interface Profession {
  label: string
  hourlyRate: number
  ccRate: number
}

export interface RevenueCalculatorProps {
  variant: "gp" | "allied-health" | "specialist" | "practice-owner"
  professions: Profession[]
  tabData?: {
    gp: Profession[]
    "allied-health": Profession[]
    specialist: Profession[]
  }
}

const WORKING_WEEKS_PER_YEAR = 48

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)

function BarChart({
  professions,
  selectedProfession,
  hoursPerWeek,
  clinicianCount,
}: {
  professions: Profession[]
  selectedProfession: Profession
  hoursPerWeek: number
  clinicianCount: number
}) {
  const multiplier = hoursPerWeek * clinicianCount

  const bars = professions.map((p) => ({
    label: p.label,
    standardValue: p.hourlyRate * multiplier,
    ccValue: p.ccRate * multiplier,
    isSelected: p.label === selectedProfession.label,
  }))

  const allValues = bars.flatMap((b) => [b.standardValue, b.ccValue])
  const maxValue = Math.max(...allValues, 1)

  return (
    <div className="flex h-64 items-end gap-3 md:h-80 md:gap-6">
      {bars.map((bar) => (
        <div
          key={bar.label}
          className="flex flex-1 flex-col items-center gap-2"
        >
          <div className="flex w-full flex-1 items-end justify-center gap-1">
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-muted-foreground">
                {formatCurrency(bar.standardValue)}
              </span>
              <div
                className="w-8 rounded-t-md bg-chart-2 transition-all duration-300 md:w-12"
                style={{
                  height: `${(bar.standardValue / maxValue) * 100}%`,
                  minHeight: bar.standardValue > 0 ? "4px" : "0px",
                }}
                role="img"
                aria-label={`Standard rate: ${formatCurrency(bar.standardValue)} per week`}
              />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-xs font-medium text-primary">
                {formatCurrency(bar.ccValue)}
              </span>
              <div
                className="w-8 rounded-t-md bg-primary transition-all duration-300 md:w-12"
                style={{
                  height: `${(bar.ccValue / maxValue) * 100}%`,
                  minHeight: bar.ccValue > 0 ? "4px" : "0px",
                }}
                role="img"
                aria-label={`Case conferencing rate: ${formatCurrency(bar.ccValue)} per week`}
              />
            </div>
          </div>
          <span
            className={cn(
              "text-center text-xs",
              bar.isSelected
                ? "font-semibold text-foreground"
                : "text-muted-foreground"
            )}
          >
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  )
}

function CalculatorControls({
  professions,
  selectedProfession,
  onProfessionChange,
  hoursPerWeek,
  onHoursChange,
  clinicianCount,
  onClinicianCountChange,
  isPracticeOwner,
}: {
  professions: Profession[]
  selectedProfession: Profession
  onProfessionChange: (profession: Profession) => void
  hoursPerWeek: number
  onHoursChange: (value: number) => void
  clinicianCount: number
  onClinicianCountChange: (value: number) => void
  isPracticeOwner: boolean
}) {
  return (
    <div className="space-y-8">
      <div>
        <label
          htmlFor="profession-select"
          className="mb-2 block text-sm font-medium text-foreground"
        >
          Profession
        </label>
        <Select
          value={selectedProfession.label}
          onValueChange={(value) => {
            const found = professions.find((p) => p.label === value)
            if (found) onProfessionChange(found)
          }}
        >
          <SelectTrigger id="profession-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {professions.map((p) => (
              <SelectItem key={p.label} value={p.label}>
                {p.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label
            htmlFor="hours-slider"
            className="text-sm font-medium text-foreground"
          >
            Hours per week
          </label>
          <span className="text-sm font-semibold text-primary">
            {hoursPerWeek}
          </span>
        </div>
        <Slider
          id="hours-slider"
          aria-label="Hours per week"
          min={1}
          max={10}
          step={1}
          value={[hoursPerWeek]}
          onValueChange={([value]) => onHoursChange(value)}
        />
      </div>

      {isPracticeOwner && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="clinicians-slider"
              className="text-sm font-medium text-foreground"
            >
              Number of clinicians
            </label>
            <span className="text-sm font-semibold text-primary">
              {clinicianCount}
            </span>
          </div>
          <Slider
            id="clinicians-slider"
            aria-label="Number of clinicians"
            min={1}
            max={20}
            step={1}
            value={[clinicianCount]}
            onValueChange={([value]) => onClinicianCountChange(value)}
          />
        </div>
      )}
    </div>
  )
}

export function RevenueCalculator({
  variant,
  professions,
  tabData,
}: RevenueCalculatorProps) {
  const isPracticeOwner = variant === "practice-owner"
  const [activeTab, setActiveTab] = useState<
    "gp" | "allied-health" | "specialist"
  >("gp")

  const currentProfessions =
    isPracticeOwner && tabData ? tabData[activeTab] : professions
  const [selectedProfession, setSelectedProfession] = useState(
    currentProfessions[0]
  )
  const [hoursPerWeek, setHoursPerWeek] = useState(5)
  const [clinicianCount, setClinicianCount] = useState(1)

  const multiplier = isPracticeOwner
    ? hoursPerWeek * clinicianCount
    : hoursPerWeek

  const weeklyStandard = selectedProfession.hourlyRate * multiplier
  const annualStandard = weeklyStandard * WORKING_WEEKS_PER_YEAR
  const weeklyCC = selectedProfession.ccRate * multiplier
  const annualCC = weeklyCC * WORKING_WEEKS_PER_YEAR

  const handleTabChange = (value: string) => {
    const tab = value as "gp" | "allied-health" | "specialist"
    setActiveTab(tab)
    if (tabData) {
      setSelectedProfession(tabData[tab][0])
    }
  }

  const handleProfessionChange = (profession: Profession) => {
    setSelectedProfession(profession)
  }

  const calculatorContent = (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
      <CalculatorControls
        professions={currentProfessions}
        selectedProfession={selectedProfession}
        onProfessionChange={handleProfessionChange}
        hoursPerWeek={hoursPerWeek}
        onHoursChange={setHoursPerWeek}
        clinicianCount={clinicianCount}
        onClinicianCountChange={setClinicianCount}
        isPracticeOwner={isPracticeOwner}
      />

      <div className="space-y-8">
        <div
          className="grid grid-cols-2 gap-4"
          aria-live="polite"
          aria-label="Revenue summary"
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Weekly (CC)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary md:text-4xl">
                {formatCurrency(weeklyCC)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                vs {formatCurrency(weeklyStandard)} standard
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Annual (CC)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary md:text-4xl">
                {formatCurrency(annualCC)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                vs {formatCurrency(annualStandard)} standard
              </p>
            </CardContent>
          </Card>
        </div>

        <BarChart
          professions={currentProfessions}
          selectedProfession={selectedProfession}
          hoursPerWeek={hoursPerWeek}
          clinicianCount={isPracticeOwner ? clinicianCount : 1}
        />
      </div>
    </div>
  )

  return (
    <section
      role="region"
      aria-label="Revenue calculator"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        {isPracticeOwner && tabData ? (
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="space-y-8"
          >
            <TabsList className="mx-auto grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="gp">GP</TabsTrigger>
              <TabsTrigger value="allied-health">Allied Health</TabsTrigger>
              <TabsTrigger value="specialist">Specialist</TabsTrigger>
            </TabsList>
            <TabsContent value={activeTab}>{calculatorContent}</TabsContent>
          </Tabs>
        ) : (
          calculatorContent
        )}

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Assuming three 20-minute case conferences billed under MBS item X per
          hour and {WORKING_WEEKS_PER_YEAR} working weeks per year
        </p>
      </div>
    </section>
  )
}
