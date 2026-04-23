import { notFound } from "next/navigation";
import { DetailCard, DetailGrid, DetailList } from "../../components/detail-content";
import DetailPageLayout from "../../components/detail-page-layout";
import {
  categories,
  categoryBySlug,
  type CategoryConfig,
  type CategorySlug,
} from "../../data/categories";

type CategoryPageProps = {
  params: Promise<{
    category: string;
  }>;
};

function renderDetailContent(category: CategoryConfig) {
  const sharedCards = category.detailItems.map((item) => (
    <DetailCard
      key={item.title}
      toneClassName={`${category.theme.cardToneClassName}${category.detailLayout === "list" ? " p-4 text-slate-700" : ""}`}
    >
      <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
      {item.description ? <p className="mt-1 text-sm text-slate-600">{item.description}</p> : null}
    </DetailCard>
  ));

  if (category.detailLayout === "grid") {
    return <DetailGrid label={category.detailLabel}>{sharedCards}</DetailGrid>;
  }

  return <DetailList label={category.detailLabel}>{sharedCards}</DetailList>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryConfig = categoryBySlug[category as CategorySlug];

  if (!categoryConfig) {
    notFound();
  }

  return (
    <DetailPageLayout
      title={categoryConfig.title}
      description={categoryConfig.pageDescription}
      icon={categoryConfig.icon}
      headerClassName={categoryConfig.theme.headerClassName}
      iconClassName={categoryConfig.theme.iconClassName}
    >
      {renderDetailContent(categoryConfig)}
    </DetailPageLayout>
  );
}
