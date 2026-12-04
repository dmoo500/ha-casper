"""Configuration flow for CASPER."""

from homeassistant import config_entries

from .const import DOMAIN


class CasperConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Create one CASPER instance."""

    VERSION = 1

    async def async_step_user(self, user_input=None):
        """Create the configuration entry."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            return self.async_create_entry(title="CASPER", data={})
        return self.async_show_form(step_id="user")
