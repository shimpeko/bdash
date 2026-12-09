import assert from "assert";
import Postgres from "../../../../src/lib/DataSourceDefinition/Postgres";
import Redshift from "../../../../src/lib/DataSourceDefinition/Redshift";

suite("DataSourceDefinition/Postgres SSL config", () => {
  const base = { host: "db.example.com", port: 5432, user: "bdash", password: "secret", database: "bdash" };

  test("certificate verification is skipped when only SSL is on", () => {
    const config = new Postgres({ ...base, ssl: true })["getConfig"]();
    assert.deepStrictEqual(config.ssl, { rejectUnauthorized: false });
  });

  test("certificate is verified when SSL and the verify option are on", () => {
    const config = new Postgres({ ...base, ssl: true, sslVerifyCertificate: true })["getConfig"]();
    assert.deepStrictEqual(config.ssl, { rejectUnauthorized: true });
  });

  test("the verify option turns SSL on by itself", () => {
    const config = new Postgres({ ...base, sslVerifyCertificate: true })["getConfig"]();
    assert.deepStrictEqual(config.ssl, { rejectUnauthorized: true });
  });

  test("Redshift inherits the verify option", () => {
    const config = new Redshift({ ...base, ssl: true, sslVerifyCertificate: true })["getConfig"]();
    assert.deepStrictEqual(config.ssl, { rejectUnauthorized: true });
  });
});
