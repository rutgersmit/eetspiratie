'use client'

import Image from 'next/image'
import { Recipe } from '@/types/database'
import { imageUrl } from '@/lib/utils'

interface PublicRecipeDetailProps {
  recipe: Recipe
}

export default function PublicRecipeDetail({ recipe }: PublicRecipeDetailProps) {
  const signedImageUrl = imageUrl(recipe.image_path)
  const ingredientLines = recipe.ingredients
    .split('\n')
    .filter((line) => line.trim())

  return (
    <div className="min-h-screen bg-gray-50 print:min-h-0 print:bg-white">
      <div className="max-w-3xl mx-auto px-4 py-8 print:p-0">
        <div className="card overflow-hidden print:shadow-none print:border-none">
          {signedImageUrl && (
            <div className="relative aspect-video sm:aspect-[21/9] print:hidden">
              <Image
                src={signedImageUrl}
                alt={recipe.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}

          <div className="p-6 sm:p-8 print:p-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 print:text-2xl print:mb-1">
                {recipe.title}
              </h1>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-secondary print:hidden self-end sm:self-auto"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                  />
                </svg>
                Print
              </button>
            </div>

            {/* Print layout */}
            <div className="hidden print:block">
              {/* Use img tag for print compatibility */}
              {signedImageUrl && (
                <img
                  src={signedImageUrl}
                  alt={recipe.title}
                  className="w-full h-auto object-cover rounded mb-4"
                />
              )}

              {/* 2 columns: description left (2/3), ingredients right (1/3) */}
              <div className="flex gap-6">
                <div className="flex-[2]">
                  {recipe.description && (
                    <>
                      <h2 className="text-base font-semibold text-gray-900 mb-2">
                        Omschrijving
                      </h2>
                      <p className="text-gray-600 whitespace-pre-wrap text-sm">
                        {recipe.description}
                      </p>
                    </>
                  )}
                </div>
                <div className="flex-1 border-l border-gray-200 pl-6">
                  <h2 className="text-base font-semibold text-gray-900 mb-2">
                    Ingrediënten
                  </h2>
                  <ul className="text-sm space-y-1">
                    {ingredientLines.map((ingredient, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                        <span className="text-gray-700">{ingredient}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Screen description (hidden on print) */}
            {recipe.description && (
              <div className="mb-8 print:hidden">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Omschrijving
                </h2>
                <p className="text-gray-600 whitespace-pre-wrap">
                  {recipe.description}
                </p>
              </div>
            )}

            {/* Screen ingredients (hidden on print) */}
            <div className="print:hidden">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Ingrediënten
              </h2>
              <ul className="space-y-2">
                {ingredientLines.map((ingredient, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-primary-500 flex-shrink-0" />
                    <span className="text-gray-700">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {recipe.source_url && (
              <div className="mt-8 pt-6 border-t border-gray-200 print:hidden">
                <a
                  href={recipe.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-primary-600 hover:text-primary-700"
                >
                  <svg
                    className="w-4 h-4 mr-1.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  Bekijk origineel recept
                </a>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-6 print:mt-4 print:text-xs">
          Gedeeld via Eetspiratie
        </p>
      </div>
    </div>
  )
}
