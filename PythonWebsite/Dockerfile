# ==============================
# Stage 1 : Builder
# ==============================

FROM python:3.13 AS builder

WORKDIR /app

RUN python -m venv /opt/venv

ENV PATH="/opt/venv/bin:$PATH"

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .


# ==============================
# Stage 2 : Runtime
# ==============================

FROM python:3.13-slim

WORKDIR /app

COPY --from=builder /opt/venv /opt/venv

ENV PATH="/opt/venv/bin:$PATH"

COPY --from=builder /app .

EXPOSE 5000

CMD ["python", "app.py"]