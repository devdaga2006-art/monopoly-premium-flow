ALTER POLICY "Anyone can submit a lead" ON public.leads WITH CHECK (
  length(trim(name)) BETWEEN 2 AND 120
  AND length(trim(phone)) BETWEEN 6 AND 30
  AND (company IS NULL OR length(company) <= 160)
  AND (email IS NULL OR length(email) <= 255)
  AND (message IS NULL OR length(message) <= 4000)
  AND source IN ('contact_form', 'whatsapp_fab', 'ai_chatbot')
  AND status = 'new'
);