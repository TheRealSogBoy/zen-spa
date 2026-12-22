import zenSpaSchema from "@/lib/zen-spa-schema.json";

export default function LocalBusinessSchema() {
  return (
    <script
      id="local-business-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(zenSpaSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
